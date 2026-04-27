import express from "express";
import prisma from "../prisma.js";
import bcrypt from "bcryptjs"; 

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const students = await prisma.user.findMany({
      where: { role: "ALUNO" },
      include: { class: true },
    });

    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro no servidor" });
  }
});

// POST student
router.post("/", async (req, res) => {
  try {
    const { name, email, password, classId } = req.body;

    // ✅ Validação básica
    if (!name || !email || !password || !classId) {
      return res.status(400).json({ message: "Todos os campos são obrigatórios" });
    }

    // ✅ Gerar hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    const created = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword, // 🔑 Aqui usamos a senha hash
        role: "ALUNO",
        classId: Number(classId),
      },
    });


    res.json(created);

  } catch (err) {
    console.error("🔥 ERRO REAL:", err);
    res.status(500).json({ error: err.message, meta: err.meta });
  }
});

//sTUDENT
router.put("/:id", async (req, res) => {
  const id = req.params.id; // UUID string
  const { name, email, classId, password } = req.body;

  const dataToUpdate = {};
  if (name) dataToUpdate.name = name;
  if (email) dataToUpdate.email = email;
  if (classId !== undefined && classId !== "" && !isNaN(classId)) dataToUpdate.classId = Number(classId);
  if (password) dataToUpdate.password = await bcrypt.hash(password, 10);

  try {
    const updated = await prisma.user.update({
      where: { id },
      data: dataToUpdate,
    });
    res.json(updated);
  } catch (err) {
    console.error("🔥 ERRO AO ATUALIZAR ALUNO:", err);
    res.status(500).json({ message: "Erro ao atualizar aluno" });
  }
});



router.delete("/:id", async (req, res) => {
  const id = req.params.id;

  try {
    await prisma.user.delete({
      where: { id },
    });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro ao deletar professor" });
  }
});



export default router;