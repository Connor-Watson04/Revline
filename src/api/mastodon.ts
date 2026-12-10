// Where the posts come from, and which hashtags make a good car feed
const SERVER = 'https://mastodon.social';
const MAIN_TAG = 'carphotography';
// Mastodon only uses the first 4 tags in each of these two lists, and ignores the rest
const ALSO_TAGS = ['carspotting', 'carsofmastodon', 'carsofpixelfed', 'sportscars'];   // posts with any of these too
const NEVER_TAGS = ['gtav', 'filmphotography', 'analogphotography', 'streetphotography']; // Mastodon leaves these out
const MAX_PER_ACCOUNT = 2;   // stops one busy account filling the whole feed

// Our own filters, checked here in the app (no limit on how many)
const OFF_TOPIC_TAGS = ['urbex', 'abandoned', 'lego', 'hotwheels', 'cat', 'cats', 'catsofmastodon', 'catsofpixelfed', 'caturday'];
const AD_TAGS = ['ad', 'ads', 'advert', 'advertisement', 'sponsored', 'forsale', 'carsforsale', 'dealer', 'sexycars', 'sexycargirls', 'pinupmodel'];
// Words in a caption that give away an advert
const AD_WORDS = /for sale|at auction|buy now|shop now|order now|free shipping|discount|promo code|\d+% off|link in bio|dm for price|best prices?|in stock|follow for more|subscribe/i;
// Words in an account's name or bio that give away a business
const BUSINESS_WORDS = /\b(llc|inc|ltd|gmbh|dealers?|dealership|marketplace|shop|store|auctions?|imports?|parts|wholesale|automobiles|motors|sales)\b/i;
// Accounts that slip past the checks above. Add any you never want to see.
const BLOCKED_ACCOUNTS = ['ladyscombat', 'itsshekharvlog', 'cluxautos@mastodon.world'];

// The parts of Mastodon's answer we use. The real thing has far more fields.
type MastodonStatus = {
  id: string;
  created_at: string;              // when it was posted, e.g. "2026-12-10T14:03:00.000Z"
  url: string | null;
  content: string;                 // the caption, as HTML
  sensitive: boolean;              // marked as not safe to show without a warning
  spoiler_text: string;            // a content warning, if there is one
  reblog: MastodonStatus | null;   // a re-share of someone else's post
  favourites_count: number;
  replies_count: number;
  account: {
    acct: string;
    username: string;
    display_name: string;
    note: string;                  // their bio, as HTML
    bot: boolean;                  // an automated account
  };
  media_attachments: { type: string; url: string; preview_url: string }[];
  tags: { name: string }[];
};

// What a post looks like inside Revline
export type FeedPost = {
  id: string;
  name: string;        // display name, or the username if they haven't set one
  initials: string;
  handle: string;      // e.g. @sora@mastodon.social
  createdAt: string;
  imageUrl: string;
  imageCount: number;
  caption: string;
  tags: string[];
  likes: number;
  comments: number;
  url: string;         // the original post, so you can credit and link to it
};

export type FeedPage = {
  posts: FeedPost[];
  nextMaxId: string | null;   // pass this back in to get older posts; null means there are no more
};

// Turn Mastodon's HTML caption into plain text
function htmlToText(html: string) {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')        // remove every other tag
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')         // last, so "&amp;lt;" becomes "&lt;", not "<"
    .trim();
}

function makeInitials(name: string) {
  const words = name.split(/\s+/).map((w) => w.replace(/[^A-Za-z0-9]/g, '')).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return (words[0] ?? '?').slice(0, 2).toUpperCase();
}

// True if the caption links to a website. Links to hashtags and people don't count.
// Adverts and news almost always link out; people sharing car photos almost never do.
function hasOutsideLink(html: string) {
  const links = html.match(/<a\s[^>]*>/g) ?? [];
  return links.some((link) => !/class="[^"]*(mention|hashtag)/.test(link));
}

// Adverts, shops, news sites and bots
function looksLikeAdvert(status: MastodonStatus) {
  const { account } = status;
  const tags = status.tags.map((t) => t.name.toLowerCase());
  return account.bot
    || BLOCKED_ACCOUNTS.includes(account.acct)
    || hasOutsideLink(status.content)
    || BUSINESS_WORDS.test(account.display_name)
    || BUSINESS_WORDS.test(htmlToText(account.note))
    || AD_WORDS.test(htmlToText(status.content))
    || tags.some((tag) => AD_TAGS.includes(tag) || OFF_TOPIC_TAGS.includes(tag));
}

// Skip anything we shouldn't, or can't, show
function isShowable(status: MastodonStatus) {
  return !status.sensitive
    && !status.spoiler_text
    && !status.reblog
    && status.media_attachments.some((m) => m.type === 'image')
    && !looksLikeAdvert(status);
}

function toFeedPost(status: MastodonStatus): FeedPost {
  const images = status.media_attachments.filter((m) => m.type === 'image');
  const name = status.account.display_name.replace(/:\w+:/g, '').trim() || status.account.username;
  const caption = htmlToText(status.content)
    .replace(/#\w+/g, '')         // hashtags are shown separately, in lime
    .replace(/[ \t]+/g, ' ')      // squash runs of spaces
    .replace(/\n\s*\n+/g, '\n')   // and blank lines
    .trim();

  return {
    id: status.id,
    name,
    initials: makeInitials(name),
    // Accounts on mastodon.social come back without a server, so add it
    handle: status.account.acct.includes('@') ? `@${status.account.acct}` : `@${status.account.acct}@mastodon.social`,
    createdAt: status.created_at,
    imageUrl: images[0].preview_url,
    imageCount: images.length,
    caption,
    tags: status.tags.map((t) => t.name),
    likes: status.favourites_count,
    comments: status.replies_count,
    url: status.url ?? `${SERVER}/@${status.account.acct}/${status.id}`,
  };
}

// Ask Mastodon for one page of car posts. Leave maxId out for the newest.
async function fetchPage(maxId?: string): Promise<MastodonStatus[]> {
  const params = [
    'only_media=true',
    'limit=40',
    ...ALSO_TAGS.map((tag) => `${encodeURIComponent('any[]')}=${tag}`),
    ...NEVER_TAGS.map((tag) => `${encodeURIComponent('none[]')}=${tag}`),
  ];
  if (maxId) params.push(`max_id=${maxId}`);

  const response = await fetch(`${SERVER}/api/v1/timelines/tag/${MAIN_TAG}?${params.join('&')}`);
  if (!response.ok) throw new Error(`Mastodon answered ${response.status}`);
  return response.json();
}

// Get car posts ready for the feed. Keeps asking (up to 3 times) until it has a few to show.
export async function getCarPosts(maxId?: string): Promise<FeedPage> {
  const posts: FeedPost[] = [];
  const perAccount: Record<string, number> = {};
  let nextMaxId: string | null = maxId ?? null;

  for (let tries = 0; tries < 3 && posts.length < 5; tries++) {
    const statuses = await fetchPage(nextMaxId ?? undefined);
    if (statuses.length === 0) return { posts, nextMaxId: null };   // reached the end

    for (const status of statuses.filter(isShowable)) {
      const who = status.account.acct;
      perAccount[who] = (perAccount[who] ?? 0) + 1;
      if (perAccount[who] <= MAX_PER_ACCOUNT) posts.push(toFeedPost(status));
    }
    nextMaxId = statuses[statuses.length - 1].id;   // the oldest one we saw, filtered or not
  }

  return { posts, nextMaxId };
}
