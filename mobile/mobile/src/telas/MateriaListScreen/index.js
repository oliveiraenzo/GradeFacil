import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Alert } from "react-native";
import styles from "./styles";
import api from "../../Services/api";

export default function MateriaListScreen({ route, navigation }) {
  const { dia } = route.params;
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);

  // Busca matérias do backend filtrando pelo dia
  async function fetchMaterias() {
    try {
      setLoading(true);
      const response = await api.get("/materias", { params: { dia } });
      setMaterias(response.data);
    } catch (error) {
      console.log("Erro ao buscar matérias:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível carregar as matérias.");
    } finally {
      setLoading(false);
    }
  }

  // Atualiza a lista ao voltar da tela de criar/editar matéria
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      fetchMaterias();
    });

    return unsubscribe;
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4A8EF0" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{dia}</Text>

      <FlatList
        data={materias}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhuma matéria cadastrada ainda</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("MateriaDetalhesScreen", { materiaId: item._id })
            }
          >
            <Text style={styles.cardTitle}>{item.nome}</Text>
            <Text style={styles.cardSubtitle}>Horário: {item.horario}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Botão criar */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate("NovaMateriaScreen", { dia })}
      >
        <Text style={styles.addButtonText}>Adicionar Matéria</Text>
      </TouchableOpacity>
    </View>
  );
}
