import { Alert, Platform } from "react-native";

type AlertButton = {
  text?: string;
  style?: "default" | "cancel" | "destructive";
  onPress?: () => void;
};

// O Alert.alert do react-native-web é uma função vazia: na web ele não
// mostra nada e nunca chama o onPress dos botões. Por isso, na web usamos
// window.alert/window.confirm; no celular, o Alert normal do React Native.
export function showAlert(
  title: string,
  message?: string,
  buttons?: AlertButton[]
) {
  if (Platform.OS !== "web") {
    Alert.alert(title, message, buttons);
    return;
  }

  const text = message ? `${title}\n\n${message}` : title;

  if (!buttons || buttons.length <= 1) {
    window.alert(text);
    if (buttons && buttons[0]?.onPress) {
      buttons[0].onPress();
    }
    return;
  }

  const cancelButton = buttons.find((button) => button.style === "cancel");
  const confirmButton = buttons.find((button) => button !== cancelButton);

  if (window.confirm(text)) {
    confirmButton?.onPress?.();
  } else {
    cancelButton?.onPress?.();
  }
}
