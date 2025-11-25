import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import styles from "./styles";
import api from "../../Services/api";

export default function AddEditConteudoScreen({ route, navigation }) {
  const { materiaId, conteudo } = route.params || {};

  const isEdit = Boolean(conteudo);

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      setTitulo(conteudo.titulo);
      setDescricao(conteudo.descricao);
      setData(conteudo.data);
    }
  }, []);

  async function salvar() {
    if (!titulo.trim() || !descricao.trim() || !data.trim()) {
      return Alert.alert("Erro", "Preencha todos os campos!");
    }

    setLoading(true);
    const conteudoData = {
      titulo,
      descricao,
      data,
    };

    try {
      if (isEdit) {
        await api.put(`/materias/${materiaId}/conteudos/${conteudo._id}`, conteudoData);
        Alert.alert("Sucesso", "Conteúdo atualizado!");
      } else {
        await api.post(`/materias/${materiaId}/conteudos`, conteudoData);
        Alert.alert("Sucesso", "Conteúdo adicionado!");
      }
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao salvar conteúdo:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível salvar o conteúdo.");
    } finally {
      setLoading(false);
    }
  }

  async function excluir() {
    setLoading(true);
    try {
      await api.delete(`/materias/${materiaId}/conteudos/${conteudo._id}`);
      Alert.alert("Sucesso", "Conteúdo excluído!");
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao excluir conteúdo:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível excluir o conteúdo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isEdit ? "Editar Conteúdo" : "Novo Conteúdo"}
      </Text>

      <Text style={styles.label}>Título</Text>
      <TextInput
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Ex: Capítulo 5 - Funções"
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        value={descricao}
        onChangeText={setDescricao}
        placeholder="Resumo do que foi visto..."
        multiline
      />

      <Text style={styles.label}>Data</Text>
      <TextInput
        style={styles.input}
        value={data}
        onChangeText={setData}
        placeholder="DD/MM/AAAA"
      />

      <TouchableOpacity
        style={styles.saveButton}
        onPress={salvar}
        disabled={loading}
      >
        <Text style={styles.saveText}>
          {loading ? "Salvando..." : (isEdit ? "Salvar Alterações" : "Adicionar Conteúdo")}
        </Text>
      </TouchableOpacity>

      {isEdit && (
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={excluir}
          disabled={loading}
        >
          <Text style={styles.deleteText}>{loading ? "Excluindo..." : "Excluir Conteúdo"}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
