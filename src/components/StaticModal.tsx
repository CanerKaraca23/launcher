import { Pressable, View, useWindowDimensions } from "react-native";
import { useDialogFocus } from "../hooks/useDialogFocus";
import ModalBackdrop from "./ModalBackdrop";

interface IProps {
  onDismiss: () => void;
  children: React.ReactNode;
  label: string;
}

const StaticModal = ({ onDismiss, label, children }: IProps) => {
  const { height, width } = useWindowDimensions();
  const dialogFocus = useDialogFocus(onDismiss);

  return (
    <div
      {...dialogFocus}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      style={{ position: "absolute", inset: 0, zIndex: 61 }}
    >
      <ModalBackdrop />
      <View
        style={{
          position: "absolute",
          height,
          width,
          top: 0,
          left: 0,
          zIndex: 61,
        }}
      >
        <Pressable
          style={{
            height: "100%",
            width: "100%",
            // @ts-ignore cursor is a React Native Web style.
            cursor: "default",
          }}
          focusable={false}
          onPress={onDismiss}
        />
        {children}
      </View>
    </div>
  );
};

export default StaticModal;
