import { View, StyleSheet } from "react-native";
import EmojiPicker from "@/components/EmojiPicker";

import ImageViewer from "@/components/ImageViewer";
import Button from "@/components/Button";
import * as ImagePicker from "expo-image-picker";
import IconButton from "@/components/IconButton";
import CircleButton from "@/components/CircleButton";
import EmojiList from "@/components/EmojiList";
import EmojiSticker from "@/components/EmojiSticker";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEditorStore } from "@/store/editor-store";

const PlaceholderImage = require("@/assets/images/background-imae.png");

export default function Index() {
  const selectedImage = useEditorStore((state) => state.selectedImage);
  const pickedEmoji = useEditorStore((state) => state.pickedEmoji);
  const showAppOptions = useEditorStore((state) => state.showAppOptions);
  const isPickerVisible = useEditorStore((state) => state.isPickerVisible);
  const setSelectedImage = useEditorStore((state) => state.setSelectedImage);
  const setPickedEmoji = useEditorStore((state) => state.setPickedEmoji);
  const usePhoto = useEditorStore((state) => state.usePhoto);
  const reset = useEditorStore((state) => state.reset);
  const openPicker = useEditorStore((state) => state.openPicker);
  const closePicker = useEditorStore((state) => state.closePicker);

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    } else {
      alert("You did not select any image");
    }
  };
  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer
          imgSource={PlaceholderImage}
          selectedImage={selectedImage}
        />
        {pickedEmoji && (
          <EmojiSticker imageSize={40} stickerSource={pickedEmoji} />
        )}
      </View>
      {showAppOptions ? (
        <View style={styles.optionsContainer}>
          <View style={styles.optionsRow}>
            <IconButton icon="refresh" label="Reset" onPress={reset} />
            <CircleButton onPress={openPicker} />
            <IconButton icon="save-alt" label="Save" onPress={() => {}} />
          </View>
        </View>
      ) : (
        <View style={styles.footerContainer}>
          <Button
            label="Choose a photo"
            theme="primary"
            onPress={pickImageAsync}
          />
          <Button label="Use this photo" onPress={usePhoto} />
        </View>
      )}
      <EmojiPicker isVisble={isPickerVisible} onClose={closePicker}>
        <EmojiList onSelect={setPickedEmoji} onCloseModal={closePicker} />
      </EmojiPicker>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#fff",
  },
  imageContainer: {
    flex: 1,
  },
  footerContainer: {
    alignItems: "center",
    flex: 1 / 3,
  },
  optionsContainer: {
    position: "absolute",
    bottom: 80,
  },
  optionsRow: {
    alignItems: "center",
    flexDirection: "row",
  },
});
