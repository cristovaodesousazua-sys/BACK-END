import express from "express";
import prisma from "../prisma.js";

const router = express.Router();

// LISTAR professores
router.get("/", async (req, res) => {
  try {
    const professors = await prisma.user.findMany({
      where: { role: "PROFESSOR" },
      include: { class: true },
    });

    res.json(professors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erro no servidor" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, email, password, classId } = req.body;

    console.log("BODY:", req.body);

    const parsedClassId = Number(classId);

    // ❌ SEM include
    // ❌ SEM connect
    // ❌ SEM validação extra

    const created = await prisma.user.create({
      data: {
        name,
        email,
        password,
        role: "PROFESSOR",
        classId: parsedClassId
      }
    });

    console.log("CREATED:", created);

    res.json(created);

  } catch (err) {
    console.error("🔥 ERRO REAL:");
    console.error(err);
    res.status(500).json({ error: err.message, meta: err.meta });
  }
});


// PUT /professors/:id
router.put("/:id", async (req, res) => {
  const id = req.params.id; // ✅ string UUID
  const { name, email, password, classId } = req.body;

  const dataToUpdate = {};
  if (name !== undefined && name !== "") dataToUpdate.name = name;
  if (email !== undefined && email !== "") dataToUpdate.email = email;
  if (password !== undefined && password !== "") dataToUpdate.password = password;
  if (classId !== undefined && classId !== "" && !isNaN(classId)) dataToUpdate.classId = Number(classId);

  try {
    const updated = await prisma.user.update({
      where: { id }, // ✅ UUID string
      data: dataToUpdate,
    });

    res.json(updated);
  } catch (err) {
    console.error("🔥 ERRO REAL AO ATUALIZAR:");
    console.error(err);
    res.status(500).json({ message: "Erro ao atualizar professor" });
  }
});

// DELETAR professor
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