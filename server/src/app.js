import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import connectDB from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import materiaRoutes from "./routes/materiaRoutes.js"; // Importa a rota, não o controller

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

connectDB();

// Rotas
app.use("/auth", authRoutes);
app.use("/materias", materiaRoutes);

export default app;