import express from 'express';
import prisma from '../prisma.js';

const router = express.Router()


router.get('/:studentId/grades', async (req, res) => {
  console.log("ID RECEBIDO:", req.params.studentId);
    try {
    const grades = await prisma.grade.findMany({
      where: { studentId: req.params.studentId },
      orderBy: { subject: 'asc' }
    });

    res.json(grades);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar notas" });
  }
});

router.put('/:studentId/grades', async (req, res) => {
  const studentId = req.params.studentId;
  const grades = req.body;

  try {
    await prisma.$transaction([
      prisma.grade.deleteMany({
        where: { studentId }
      }),

      prisma.grade.createMany({
        data: grades.map(g => ({
          studentId,
          subject: g.subject,
          grade: Number(g.grade)
        }))
      })
    ]);

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao atualizar notas" });
  }
});

export default router;