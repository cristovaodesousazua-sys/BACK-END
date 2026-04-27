import express from "express";
import auth from "../middlewares/auth.js";
import authorizeRoles from "../middlewares/authorizeRoles.js";

const router = express.Router();


router.get(
  "/admin",
  auth,
  authorizeRoles("ADMIN"),
  (req, res) => {
    res.json({ message: "Área do ADMIN" });
  }
);

router.get(
  "/professores",
  auth,
  authorizeRoles("ADMIN", "PROFESSOR"),
  (req, res) => {
    res.json({ message: "Área de professores" });
  }
);


router.get(
  "/aluno",
  auth,
  authorizeRoles("ALUNO"),
  (req, res) => {
    res.json({ message: "Área do aluno" });
  }
);


export default router;