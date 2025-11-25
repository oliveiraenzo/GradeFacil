import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import styles from "./styles";
import api from "../../Services/api";

export default function NovaMateriaScreen({ route, navigation }) {
  const materiaToEdit = route.params?.materia;
  const isEditing = !!materiaToEdit;
  const diaDaSemana = materiaToEdit?.dia || route.params.dia;

  const [nome, setNome] = useState("");
  const [horario, setHorario] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [foto, setFoto] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing && materiaToEdit) {
      setNome(materiaToEdit.nome || "");
      setHorario(materiaToEdit.horario || "");
      setObservacoes(materiaToEdit.observacoes || "");
      setFoto(materiaToEdit.foto || null);
    }
  }, [isEditing, materiaToEdit]);

  const selecionarImagem = async () => {
    Alert.alert("Funcionalidade não implementada", "A seleção de imagem ainda será adicionada.");
  };

  const salvarMateria = async () => {
    if (!nome || !horario) {
      Alert.alert("Atenção", "Preencha pelo menos o nome e o horário!");
      return;
    }

    setLoading(true);

    const materiaData = {
      nome,
      horario,
      observacoes,
      foto,
      dia: diaDaSemana,
    };

    try {
      if (isEditing) {
        await api.put(`/materias/${materiaToEdit._id}`, materiaData);
        Alert.alert("Sucesso", "Matéria atualizada!");
      } else {
        await api.post("/materias", materiaData);
        Alert.alert("Sucesso", "Matéria criada!");
      }
      navigation.goBack();
    } catch (error) {
      console.log("Erro ao salvar matéria:", error.response?.data || error);
      Alert.alert("Erro", "Não foi possível salvar a matéria. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {isEditing ? "Editar Matéria" : "Adicionar Matéria"}
      </Text>
      <Text style={styles.subtitle}>{diaDaSemana}</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome da matéria"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Horário (ex: 19:00)"
        value={horario}
        onChangeText={setHorario}
      />

      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Observações (opcional)"
        value={observacoes}
        onChangeText={setObservacoes}
        multiline
      />

      {foto && <Image source={{ uri: foto }} style={styles.preview} />}

      <TouchableOpacity style={styles.photoButton} onPress={selecionarImagem}>
        <Text style={styles.photoButtonText}>
          {foto ? "Trocar Foto" : "Adicionar Foto"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={salvarMateria}
        disabled={loading}
      >
        <Text style={styles.saveButtonText}>
          {loading ? "Salvando..." : (isEditing ? "Salvar Alterações" : "Salvar Matéria")}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
