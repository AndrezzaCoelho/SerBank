import { Platform, StyleSheet, View } from "react-native";
import Navigation from "../../Navigation";

export default function App() {
  // No celular (Expo Go / build nativo) o app ocupa a tela toda, como sempre.
  if (Platform.OS !== "web") {
    return <Navigation />;
  }

  // Na web, o app foi desenhado para tela de celular (portrait). Em janelas
  // largas ele é centralizado numa coluna com largura de celular, com um
  // fundo neutro ao redor, em vez de esticar para a largura toda.
  return (
    <View style={styles.page}>
      <View style={styles.column}>
        <Navigation />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#E8EEF3",
  },
  column: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    backgroundColor: "#FFFFFF",
    shadowColor: "#1B2A3A",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
  },
});
