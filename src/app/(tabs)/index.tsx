import { useEffect, useRef, useState } from "react";
import { FlatList, ScrollView, Text, View } from "react-native";
import { useScrollToTop } from "expo-router";
import { colors, fontSize, spacing } from "@/constants/theme";
import LoadingPost from "@/components/Posts/LoadingPost";
import Button from "@/components/Reusable/Button";
import Post from "@/components/Posts/Post";
import { getCarPosts, type FeedPost } from "@/api/mastodon";

export default function Index() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [nextMaxId, setNextMaxId] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState(false);

  // Tapping the Feed tab while you're already on the feed scrolls back to the top
  const listRef = useRef<FlatList<FeedPost>>(null);
  useScrollToTop(listRef);

  function loadFirstPage() {
    getCarPosts()
      .then((page) => {
        setPosts(page.posts);
        setNextMaxId(page.nextMaxId);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(loadFirstPage, []);

  function retry() {
    setStatus("loading");
    loadFirstPage();
  }

  function loadMore() {
    if (loadingMore || nextMaxId === null) return;   // already loading, or nothing left
    setLoadingMore(true);
    getCarPosts(nextMaxId)
      .then((page) => {
        setPosts((current) => [...current, ...page.posts]);
        setNextMaxId(page.nextMaxId);
      })
      .catch(() => {})                                 // try again on the next scroll
      .finally(() => setLoadingMore(false));
  }

  if (status === "loading") {
    return (
      <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.lg }}>
        {[1, 2, 3].map((n) => <LoadingPost key={n} />)}
      </ScrollView>
    );
  }

  if (status === "error") {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, padding: spacing.lg, justifyContent: "center", gap: spacing.lg }}>
        <Text style={{ color: colors.text, fontSize: fontSize.body, textAlign: "center" }}>Could not load posts. Check your connection.</Text>
        <Button title="Try again" onPress={retry} />
      </View>
    );
  }

  return (
    <FlatList
      ref={listRef}
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg }}
      data={posts}
      keyExtractor={(post) => post.id}
      renderItem={({ item }) => <Post post={item} />}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={loadingMore ? <LoadingPost /> : undefined}
    />
  );
}
