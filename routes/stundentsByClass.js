import express from 'express';
import prisma from '../prisma.js';

const router = express.Router(); // 🔥 ISSO ESTAVA FALTANDO

router.get('/:classId/students', async (req, res) => {
  const classId = Number(req.params.classId);

  try {
    const students = await prisma.user.findMany({
      where: {
        role: "ALUNO",
        classId: classId
      }
    });

    const result = await Promise.all(
      students.map(async (s) => {
        const grades = await prisma.grade.findMany({
          where: { studentId: s.id }
        });

        const average =
          grades.length > 0
            ? grades.reduce((a, b) => a + b.grade, 0) / grades.length
            : null;

        return {
          ...s,
          average
        };
      })
    );

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar alunos" });
  }
});

export default router;