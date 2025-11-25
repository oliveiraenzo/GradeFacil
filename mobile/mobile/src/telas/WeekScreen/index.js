import React from "react";
import { View, Text, TouchableOpacity, FlatList } from "react-native";
import styles from "./styles";

const dias = [
  { id: "1", nome: "Segunda-feira" },
  { id: "2", nome: "Terça-feira" },
  { id: "3", nome: "Quarta-feira" },
  { id: "4", nome: "Quinta-feira" },
  { id: "5", nome: "Sexta-feira" },
];

export default function WeekScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sua Semana</Text>

      <FlatList
        data={dias}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.dayButton}
            onPress={() => navigation.navigate("MateriaListScreen", { dia: item.nome })}
          >
            <Text style={styles.dayText}>{item.nome}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
