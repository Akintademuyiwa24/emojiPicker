import { usePosts } from "@/hooks/use-posts";
import type { Post } from "@/lib/api";
import Ionicons from "@expo/vector-icons/Ionicons";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function FeedScreen() {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePosts();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#ffd33d" />
        <Text style={styles.muted}>Loading posts…</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Ionicons name="cloud-offline-outline" size={40} color="#ffd33d" />
        <Text style={styles.errorTitle}>Couldn&apos;t load the feed</Text>
        <Text style={styles.muted}>{error.message}</Text>
        <Pressable
          style={styles.retryButton}
          onPress={() => refetch()}
          accessibilityRole="button"
          accessibilityLabel="Retry loading posts"
        >
          <Text style={styles.retryLabel}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  const posts = data?.pages.flatMap((page) => page.posts) ?? [];

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      refreshing={isRefetching}
      onRefresh={() => refetch()}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListHeaderComponent={<Text style={styles.heading}>Community feed</Text>}
      ListEmptyComponent={
        <Text style={styles.muted}>No posts yet. Pull to refresh.</Text>
      }
      ListFooterComponent={
        isFetchingNextPage ? (
          <View style={styles.footer}>
            <ActivityIndicator color="#ffd33d" />
          </View>
        ) : !hasNextPage && posts.length > 0 ? (
          <Text style={styles.endOfFeed}>You&apos;re all caught up.</Text>
        ) : null
      }
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => <PostCard post={item} />}
    />
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{post.title}</Text>
      <Text style={styles.cardBody}>{post.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 12,
  },
  muted: {
    color: "#9aa0a6",
    fontSize: 14,
    textAlign: "center",
  },
  errorTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
  retryButton: {
    marginTop: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#ffd33d",
  },
  retryLabel: {
    color: "#ffd33d",
    fontSize: 14,
    fontWeight: "600",
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  heading: {
    color: "#000",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  separator: {
    height: 12,
  },
  card: {
    backgroundColor: "#2f343a",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#3d434a",
  },
  cardTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    textTransform: "capitalize",
  },
  cardBody: {
    color: "#9aa0a6",
    fontSize: 13,
    lineHeight: 19,
  },
  footer: {
    paddingVertical: 24,
    alignItems: "center",
  },
  endOfFeed: {
    color: "#6b7178",
    fontSize: 13,
    textAlign: "center",
    paddingVertical: 24,
  },
});
