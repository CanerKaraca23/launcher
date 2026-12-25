import { StyleSheet, View, type ViewStyle } from "react-native";

export const modalBackdropColor = "#16112424";

export default function ModalBackdrop() {
  return <View style={styles.backdrop} pointerEvents="none" aria-hidden />;
}

const styles = StyleSheet.create({
  backdrop: {
    position: "fixed" as ViewStyle["position"],
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: modalBackdropColor,
  },
});
