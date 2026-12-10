import { Alert, Platform } from "react-native";

/** Alert on native, window.alert on web (RN Web has no Alert UI). */
export function notify(title: string, message?: string) {
  const text = message ? `${title}\n\n${message}` : title;

  if (Platform.OS === "web") {
    if (typeof window !== "undefined") window.alert(text);
    return;
  }

  Alert.alert(title, message);
}
