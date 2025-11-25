import mongoose from "mongoose";

const ProvaSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String },
  data: { type: Date, required: true },
});

const ConteudoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descricao: { type: String },
  data: { type: Date, required: true },
});

const MateriaSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  dia: { type: String, required: true },
  horario: { type: String, required: true },
  foto: { type: String },
  provas: [ProvaSchema],
  conteudos: [ConteudoSchema],
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

export default mongoose.model("Materia", MateriaSchema);
