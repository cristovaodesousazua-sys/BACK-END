router.get('/students-with-grades/:classId', async (req, res) => {
  const classId = Number(req.params.classId);

  try {
    const students = await prisma.user.findMany({
      where: {
        role: "ALUNO",
        classId
      },
      include: {
        grades: true
      }
    });

    const result = students.map(s => {
      const avg = s.grades.length
        ? s.grades.reduce((a, b) => a + b.grade, 0) / s.grades.length
        : null;

      return {
        id: s.id,
        name: s.name,
        grades: s.grades,
        average: avg
      };
    });

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar dados" });
  }
});