import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../../Services/api";
import styles from "./styles";
import { AuthContext } from "../../Context/AuthContext";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // controla visibilidade da senha

  const { login } = useContext(AuthContext);

  async function handleLogin() {
    if (!email || !password) {
      return Alert.alert("Erro", "Preencha todos os campos.");
    }

    try {
      const response = await api.post("/auth/login", { email, password });
      const token = response.data.token;

      // Salva o token no AsyncStorage
      await AsyncStorage.setItem("token", token);

      // Atualiza o estado global de login
      await login(token);

      Alert.alert("Sucesso", "Login realizado!");
      navigation.replace("WeekScreen"); // navega para a tela principal
    } catch (error) {
      console.log("Erro no login:", error.response?.data || error);
      Alert.alert("Erro", "Email ou senha inválidos.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Entrar</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <View style={{ position: "relative", width: "100%" }}>
        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#999"
          secureTextEntry={!showPassword} // alterna visibilidade
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: 10,
            top: 12, // ajuste conforme o padding do TextInput
          }}
        >
          <Text style={{ color: "#4A8EF0", fontWeight: "600" }}>
            {showPassword ? "Ocultar" : "Mostrar"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Register")}>
        <Text style={styles.link}>Criar conta</Text>
      </TouchableOpacity>
    </View>
  );
}
