import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Configuracoes({ nome }) {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Configurações</Text>
      <Text style={styles.texto}>Usuário: {nome}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", alignItems: "center", justifyContent: "center" },
  texto: { color: "#fff" }
});