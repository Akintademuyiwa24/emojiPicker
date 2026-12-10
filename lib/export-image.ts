import type { RefObject } from "react";
import { Platform, type View } from "react-native";
import { captureRef } from "react-native-view-shot";
import * as MediaLibrary from "expo-media-library";

export type SaveResult = {
  uri: string;
  savedTo: "library" | "download";
};

/**
 * Captures the canvas view as a PNG and saves it.
 * - Native: writes to the device photo library (with permission).
 * - Web: triggers a browser download.
 */
export async function saveCanvas(
  ref: RefObject<View | null>,
  fileName = "freestyle-post.png"
): Promise<SaveResult> {
  if (!ref.current) {
    throw new Error("The canvas isn't ready yet. Try again in a moment.");
  }

  const uri = await captureRef(ref, {
    format: "png",
    quality: 1,
    result: Platform.OS === "web" ? "data-uri" : "tmpfile",
  });

  if (Platform.OS === "web") {
    triggerWebDownload(uri, fileName);
    return { uri, savedTo: "download" };
  }

  const permission = await MediaLibrary.requestPermissionsAsync(true);
  if (!permission.granted) {
    throw new Error(
      permission.canAskAgain
        ? "Photo access is needed to save your creation."
        : "Photo access is blocked. Enable it in Settings to save."
    );
  }

  const fileUri = uri.startsWith("file://") ? uri : `file://${uri}`;
  await MediaLibrary.saveToLibraryAsync(fileUri);
  return { uri, savedTo: "library" };
}

function triggerWebDownload(dataUri: string, fileName: string) {
  const link = document.createElement("a");
  link.href = dataUri;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
