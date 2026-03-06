import React, { useState } from "react";
import { View, Text, Button, TextInput, StyleSheet } from "react-native";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "expo-router";

export default function Login() {
  const [name, setName] = useState(""); 
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  function handleLogin() {
    if (!name.trim() || !email.trim()) {
      alert("Por favor, insira seu nome e email");
      return;
    }
    login(email.trim(), name.trim());
    router.replace("/(tabs)");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo ao App Profissional</Text>

      {}
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      {}
      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Button title="Entrar no Sistema" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  input: {
    width: "100%",
    height: 40,
    borderColor: "#888",
    borderWidth: 1,
    paddingHorizontal: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});