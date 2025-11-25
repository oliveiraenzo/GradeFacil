import Materia from "../models/Materia.js";

// Listar todas as matérias
export const getMaterias = async (req, res) => {
  try {
    const { dia } = req.query;
    const query = { userId: req.user.id };

    if (dia) {
      query.dia = dia;
    }

    const materias = await Materia.find(query);
    return res.json(materias);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar matérias" });
  }
};

// Obter uma matéria
export const getMateria = async (req, res) => {
  try {
    const materia = await Materia.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!materia) {
      return res.status(404).json({ error: "Matéria não encontrada" });
    }
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar matéria" });
  }
};

// Criar nova matéria
export const createMateria = async (req, res) => {
  try {
    const materia = await Materia.create({
      ...req.body,
      userId: req.user.id
    });
    return res.status(201).json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao criar matéria" });
  }
};

// Atualizar matéria
export const updateMateria = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao atualizar" });
  }
};

// Deletar matéria
export const deleteMateria = async (req, res) => {
  try {
    await Materia.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    return res.json({ message: "Matéria deletada" });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao deletar" });
  }
};

// Adicionar Prova
export const addProva = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $push: { provas: req.body } },
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao adicionar prova" });
  }
};

// Deletar Prova
export const deleteProva = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $pull: { provas: { _id: req.params.provaId } } },
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao deletar prova" });
  }
};

// Atualizar Prova
export const updateProva = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id, "provas._id": req.params.provaId },
      { $set: { "provas.$": req.body } },
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao atualizar prova" });
  }
};

// Adicionar Conteúdo (Adiciona ao array 'conteudos')
export const addConteudo = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $push: { conteudos: req.body } }, 
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao adicionar conteúdo" });
  }
};

// Atualizar Conteúdo
export const updateConteudo = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id, "conteudos._id": req.params.conteudoId },
      { $set: { "conteudos.$": req.body } },
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao atualizar conteúdo" });
  }
};

// Deletar Conteúdo
export const deleteConteudo = async (req, res) => {
  try {
    const materia = await Materia.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { $pull: { conteudos: { _id: req.params.conteudoId } } },
      { new: true }
    );
    return res.json(materia);
  } catch (error) {
    return res.status(500).json({ error: "Erro ao deletar conteúdo" });
  }
};