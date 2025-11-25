import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import styles from "./styles";
import api from "../../Services/api";

export default function EditProvaScreen({ route, navigation }) {
  const { materiaId, prova } = route.params;

  const [titulo, setTitulo] = useState(prova.titulo);
  const [data, setData] = useState(prova.data);
  const [descricao, setDescricao] = useState(prova.descricao);
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    if (!titulo || !data) {
      Alert.alert("Atenção", "Preencha o título e a data da prova.");
      return;
    }

    setLoading(true);
    try {
      await api.put(`/materias/${materiaId}/provas/${prova._id}`, {
        titulo,
        data,
        descricao,
      });
      Alert.alert("Sucesso", "Prova atualizada!");
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao salvar prova:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível salvar as alterações.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    setLoading(true);
    try {
      await api.delete(`/materias/${materiaId}/provas/${prova._id}`);
      Alert.alert("Sucesso", "Prova excluída!");
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao deletar prova:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível excluir a prova.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Prova</Text>

      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Título da Prova"
      />
      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="Data (ex: DD/MM/AAAA)"
      />
      <TextInput
        style={[styles.input, { height: 120 }]}
        value={descricao}
        multiline
        onChangeText={setDescricao}
        placeholder="Conteúdo a estudar (opcional)"
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.saveText}>{loading ? "Salvando..." : "Salvar Alterações"}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}
        disabled={loading}
      >
        <Text style={styles.deleteText}>{loading ? "Excluindo..." : "Excluir Prova"}</Text>
      </TouchableOpacity>
    </View>
  );
}
