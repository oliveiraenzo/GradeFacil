import React, { useEffect, useState, useCallback } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, Alert } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import styles from "./styles";
import api from "../../Services/api";

export default function MateriaDetalhesScreen({ route, navigation }) {
  const { materiaId } = route.params || {};
  const [materia, setMateria] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carrega a matéria do backend
  const fetchMateria = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/materias/${materiaId}`);
      setMateria(response.data);
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível carregar a matéria.");
    } finally {
      setLoading(false);
    }
  }, [materiaId]);

  // Atualiza ao focar na tela
  useFocusEffect(
    useCallback(() => {
      fetchMateria();
    }, [fetchMateria])
  );

  async function deletarMateria() {
    Alert.alert(
      "Confirmação",
      `Deseja realmente deletar a matéria "${materia.nome}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Deletar",
          onPress: async () => {
            try {
              await api.delete(`/materias/${materiaId}`);
              Alert.alert("Sucesso", "Matéria deletada!");
              navigation.goBack();
            } catch (error) {
              console.log(error);
              Alert.alert("Erro", "Não foi possível deletar a matéria.");
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  if (!materia) {
    return (
      <View style={styles.container}>
        <Text>Detalhes da matéria não encontrados.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{materia.nome}</Text>
      {materia.foto && <Image source={{ uri: materia.foto }} style={styles.image} />}

      {/* Informações básicas */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Dia da Semana:</Text>
        <Text style={styles.value}>{materia.dia}</Text>

        <Text style={styles.label}>Horário:</Text>
        <Text style={styles.value}>{materia.horario}</Text>
      </View>

      {/* PROVAS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📅 Provas</Text>
        {materia.provas?.length > 0 ? (
          <FlatList
            data={materia.provas}
            keyExtractor={(item) => item._id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate("EditProvaScreen", { materiaId: materia._id, prova: item })}
              >
                <Text style={styles.cardTitle}>{item.titulo}</Text>
                <Text style={styles.cardSubtitle}>Data: {item.data}</Text>
                <Text style={styles.cardSubtitle}>Descrição: {item.descricao}</Text>
              </TouchableOpacity>
            )}
          />
        ) : (
          <Text style={styles.emptyText}>Nenhuma prova cadastrada.</Text>
        )}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("AddProvaScreen", { materiaId: materia._id })}
        >
          <Text style={styles.addText}>Adicionar Prova</Text>
        </TouchableOpacity>
      </View>

      {/* CONTEÚDOS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Conteúdos</Text>
        {materia.conteudos?.length > 0 ? (
          <FlatList
            data={materia.conteudos}
            keyExtractor={(item) => item._id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate("AddEditConteudoScreen", { materiaId: materia._id, conteudo: item })}
              >
                <Text style={styles.cardTitle}>{item.titulo}</Text>
                <Text style={styles.cardSubtitle}>Descrição: {item.descricao}</Text>
                <Text style={styles.cardSubtitle}>Data: {item.data}</Text>
              </TouchableOpacity>
            )}
          />
        ) : (
          <Text style={styles.emptyText}>Nenhum conteúdo registrado.</Text>
        )}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate("AddEditConteudoScreen", { materiaId: materia._id })}
        >
          <Text style={styles.addText}>Adicionar Conteúdo</Text>
        </TouchableOpacity>
      </View>

      {/* Editar matéria */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate("NovaMateriaScreen", { materia })}
      >
        <Text style={styles.editText}>Editar Matéria</Text>
      </TouchableOpacity>

      {/* Excluir matéria */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={deletarMateria}
      >
        <Text style={styles.deleteText}>Excluir Matéria</Text>
      </TouchableOpacity>
    </View>
  );
}
