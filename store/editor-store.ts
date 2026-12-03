import type { ImageSourcePropType } from "react-native";
import { create } from "zustand";

type EditorState = {
  selectedImage?: string;
  pickedEmoji?: ImageSourcePropType;
  showAppOptions: boolean;
  isPickerVisible: boolean;

  setSelectedImage: (uri: string) => void;
  setPickedEmoji: (emoji: ImageSourcePropType) => void;
  usePhoto: () => void;
  reset: () => void;
  openPicker: () => void;
  closePicker: () => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  selectedImage: undefined,
  pickedEmoji: undefined,
  showAppOptions: false,
  isPickerVisible: false,

  setSelectedImage: (uri) =>
    set({ selectedImage: uri, showAppOptions: true, pickedEmoji: undefined }),

  setPickedEmoji: (emoji) =>
    set({ pickedEmoji: emoji, isPickerVisible: false }),

  usePhoto: () => set({ showAppOptions: true }),

  reset: () => set({ showAppOptions: false, pickedEmoji: undefined }),

  openPicker: () => set({ isPickerVisible: true }),

  closePicker: () => set({ isPickerVisible: false }),
}));
