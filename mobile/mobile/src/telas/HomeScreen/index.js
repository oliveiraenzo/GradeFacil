import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* TÍTULO */}
      <Text style={styles.title}>GradeFácil</Text>

      {/* SUBTÍTULO */}
      <Text style={styles.subtitle}>
        Organize sua rotina da faculdade de um jeito simples e rápido.
      </Text>

      {/* BOTÕES */}
      <View style={styles.buttonArea}>

        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonTextPrimary}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonSecondary}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.buttonTextSecondary}>Criar Conta</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}
