import authorizeRoles from "../middlewares/authorizeRoles.js";

// middlewares/authorizeRoles.js
export default function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Acesso negado" });
    }
    next();
  };
}

app.get('/dashboard/admin', protegerRole('admin'), (req, res) => {
    res.render('dashboard_admin');
});

app.get('/dashboard/professor', protegerRole('professor'), (req, res) => {
    res.render('dashboard_professor');
});

app.get('/dashboard/aluno', protegerRole('aluno'), (req, res) => {
    res.render('dashboard_aluno');
});