import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Linking,
  Pressable,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import Constants from "expo-constants";

const FEATURES: { icon: keyof typeof Ionicons.glyphMap; title: string; body: string }[] = [
  {
    icon: "images-outline",
    title: "Pick a photo",
    body: "Choose any image from your library and edit it right away.",
  },
  {
    icon: "sparkles-outline",
    title: "Add a sticker",
    body: "Open the picker and drop an emoji sticker onto your photo.",
  },
  {
    icon: "move-outline",
    title: "Drag it around",
    body: "Move the sticker anywhere on the canvas with your finger.",
  },
  {
    icon: "resize-outline",
    title: "Tap to resize",
    body: "Tap the sticker to scale it up or back down, smoothly.",
  },
  {
    icon: "download-outline",
    title: "Save it",
    body: "Export the finished canvas as a PNG to your photo library or downloads.",
  },
];

const STACK = [
  "React Native",
  "Expo",
  "Expo Router",
  "TypeScript",
  "Reanimated",
  "Gesture Handler",
];

export default function AboutScreen() {
  const version = Constants.expoConfig?.version ?? "1.0.0";

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image source={require("@/assets/images/icon.png")} style={styles.logo} />

      <Text style={styles.title}>FreestylePosts</Text>
      <Text style={styles.tagline}>Turn your photos into stickers.</Text>

      <Text style={styles.description}>
        FreestylePosts is a small, focused photo editor. Pick an image, add a
        sticker, then drag and resize it until it looks just right. Open,
        playful, and built to feel native on every device.
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What you can do</Text>
        {FEATURES.map((feature) => (
          <View key={feature.title} style={styles.featureRow}>
            <View style={styles.featureIcon}>
              <Ionicons name={feature.icon} size={22} color="#ffd33d" />
            </View>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureBody}>{feature.body}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Built with</Text>
        <View style={styles.chips}>
          {STACK.map((item) => (
            <View key={item} style={styles.chip}>
              <Text style={styles.chipText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <Pressable
        onPress={() => Linking.openURL("https://expo.dev")}
        style={styles.footer}
        accessibilityRole="link"
        accessibilityLabel="Learn more about Expo"
      >
        <Ionicons name="open-outline" size={16} color="#9aa0a6" />
        <Text style={styles.footerText}>Made with Expo · v{version}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#25292e",
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    alignItems: "center",
  },
  logo: {
    width: 88,
    height: 88,
    borderRadius: 22,
    marginBottom: 16,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  tagline: {
    color: "#ffd33d",
    fontSize: 15,
    marginTop: 6,
    marginBottom: 20,
  },
  description: {
    color: "#c7cbd1",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 28,
  },
  section: {
    width: "100%",
    marginBottom: 28,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 14,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#2f343a",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 2,
  },
  featureBody: {
    color: "#9aa0a6",
    fontSize: 13,
    lineHeight: 19,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#2f343a",
    borderWidth: 1,
    borderColor: "#3d434a",
  },
  chipText: {
    color: "#e6e8ea",
    fontSize: 13,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 4,
  },
  footerText: {
    color: "#9aa0a6",
    fontSize: 13,
  },
});
