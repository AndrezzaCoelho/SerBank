import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

type Props = {
  // Para onde ir se não houver tela anterior na pilha (ex.: abriu direto nela).
  fallbackRoute?: string;
  color?: string;
};

// Botão de voltar das telas internas. Usa goBack() quando há tela anterior;
// se não houver, navega para a rota de reserva (Home por padrão).
export default function BackButton({
  fallbackRoute = "Home",
  color = "#1A535C",
}: Props) {
  const navigation = useNavigation<any>();

  const handlePress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(fallbackRoute);
    }
  };

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={handlePress}
      accessibilityLabel="Voltar"
    >
      <Ionicons name="chevron-back" size={24} color={color} />
      <Text style={[styles.text, { color }]}>Voltar</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingRight: 12,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
