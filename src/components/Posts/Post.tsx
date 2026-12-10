import { Image } from "expo-image";
import PostContainer from "./PostContainer";
import PostFooter from "./PostFooter";
import { timeAgo } from "@/utils/time-ago";
import type { FeedPost } from "@/api/mastodon";

export default function Post({ post }: { post: FeedPost }) {
  return (
    <PostContainer
      initials={post.initials}
      name={post.name}
      handle={post.handle}
      time={timeAgo(post.createdAt)}
      footer={<PostFooter likes={post.likes} comments={post.comments} caption={post.caption} tags={post.tags} />}
    >
      <Image
        source={{ uri: post.imageUrl }}
        placeholder={require("@/assets/images/revline-placeholder.png")}
        contentFit="cover"
        transition={200}
        style={{ width: "100%", height: "100%" }}
      />
    </PostContainer>
  );
}
