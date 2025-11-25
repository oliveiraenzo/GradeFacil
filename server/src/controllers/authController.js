import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export default {
  async register(req, res) {
    try {
      console.log("Requisição de registro recebida:", req.body);

      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email e senha são obrigatórios" });
      }

      const userExists = await User.findOne({ email });
      console.log("Usuário existente:", userExists);

      if (userExists) {
        return res.status(400).json({ error: "Email já cadastrado" });
      }

      const hash = await bcrypt.hash(password, 1);
      console.log("Senha criptografada:", hash);

      const user = await User.create({ email, password: hash });
      console.log("Usuário criado:", user);

      return res.status(201).json({
        message: "Usuário criado",
        userId: user._id
      });
    } catch (error) {
      console.error("Erro no registro:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  },

  async login(req, res) {
    try {
      console.log("Requisição de login recebida:", req.body);

      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email e senha são obrigatórios" });
      }

      const user = await User.findOne({ email });
      console.log("Usuário encontrado:", user);

      if (!user) {
        return res.status(400).json({ error: "Usuário não encontrado" });
      }

      const valid = await bcrypt.compare(password, user.password);
      console.log("Senha válida?", valid);

      if (!valid) {
        return res.status(400).json({ error: "Senha incorreta" });
      }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
      console.log("Token gerado:", token);

      return res.json({ token });
    } catch (error) {
      console.error("Erro no login:", error);
      return res.status(500).json({ error: "Erro no servidor" });
    }
  }
};
