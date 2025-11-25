import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import styles from "./styles";
import api from "../../Services/api";

export default function AddProvaScreen({ route, navigation }) {
  const { materiaId } = route.params;

  const [titulo, setTitulo] = useState("");
  const [data, setData] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!titulo || !data) {
      Alert.alert("Atenção", "Preencha o título e a data da prova.");
      return;
    }

    setLoading(true);
    try {
      await api.post(`/materias/${materiaId}/provas`, {
        titulo,
        data,
        descricao,
      });
      Alert.alert("Sucesso", "Prova adicionada!");
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao criar prova:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível adicionar a prova.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar Prova</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Data (DD/MM/AAAA)"
        value={data}
        onChangeText={setData}
      />

      <TextInput
        style={[styles.input, { height: 120 }]}
        placeholder="Descrição"
        multiline
        value={descricao}
        onChangeText={setDescricao}
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleCreate}
        disabled={loading}
      >
        <Text style={styles.saveText}>{loading ? "Salvando..." : "Salvar"}</Text>
      </TouchableOpacity>
    </View>
  );
}
