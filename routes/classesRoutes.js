import express from 'express';
import prisma from '../prisma.js';

const router = express.Router();

// GET classes
router.get('/', async (req, res) => {
  const classes = await prisma.class.findMany();
  res.json(classes);
});


// POST class
router.post('/', async (req, res) => {
  try {
      console.log("BODY:", req.body);
    const { name } = req.body; // req.body precisa ter { name }
    const newClass = await prisma.class.create({ data: { name } });
    res.json(newClass);
  } catch (err) {
    res.status(400).json({ message: "Turma já existe" });
  }
});

// PUT /classes/:id
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id); // 🔥 CORRIGIDO
  const { name } = req.body;

  try {
    const updatedClass = await prisma.class.update({
      where: { id },
      data: { name },
    });

    res.json(updatedClass);

  } catch (err) {
    console.error("ERRO REAL:", err);

    res.status(500).json({
      message: "Erro ao atualizar turma",
      error: err.message
    });
  }
});

// DELETE class
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {

    // agora apagar turma
    await prisma.class.delete({
      where: { id: Number(id)},
    });

    res.json({ success: true });

  } catch (err) {
    console.error("ERRO REAL:", err);
    res.status(500).json({
      message: "Erro ao deletar turma",
      error: err.message
    });
  }
});

export default router;