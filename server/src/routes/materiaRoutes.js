import { Router } from "express";
import auth from "../middleware/authMiddleware.js";
import {
  getMaterias,
  getMateria,
  createMateria,
  updateMateria,
  deleteMateria,
  addProva,
  addConteudo,
  deleteProva,
  updateProva,
  updateConteudo,
  deleteConteudo,
} from "../controllers/materiaController.js";

const router = Router();

// Aplica o middleware 'auth' em todas as rotas abaixo
router.use(auth);

// CRUD Matéria
router.get("/", getMaterias);
router.get("/:id", getMateria);
router.post("/", createMateria);
router.put("/:id", updateMateria);
router.delete("/:id", deleteMateria);

// Provas
router.post("/:id/provas", addProva);
router.put("/:id/provas/:provaId", updateProva);
router.delete("/:id/provas/:provaId", deleteProva);

// Conteúdos
router.post("/:id/conteudos", addConteudo);
router.put("/:id/conteudos/:conteudoId", updateConteudo);
router.delete("/:id/conteudos/:conteudoId", deleteConteudo);

export default router;