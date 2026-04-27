import express from "express";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken';
import prisma from '../prisma.js';
import { getDashboardUrl } from '../utils/helpers.js';

const router = express.Router();

const SECRET = process.env.JWT_SECRET;


//Cadastro
router.post('/cadastro',async (req,res) =>{
 
 try{
  const user = req.body



  const salt = await bcrypt.genSalt(10)
  const hashPassword = await bcrypt.hash(user.password, salt)

   const userDB = await prisma.user.create({
      data:{
      name:  user.name,
      email: user.email,
      password :hashPassword,
      role: "ALUNO"
      },
  })

  res.status(201).json(userDB)
  }catch(err){
    res.status(500).json({message:'Erro no servidor,tente novamente'})
  }
})






//LOGIN 
router.post("/login", async (req, res) => {
  try {
    console.log("BODY:", req.body);
    const { email, password } = req.body;

    // 🔒 Validação básica
    if (!email || !password) {
      return res.status(400).json({ message: "Email e senha são obrigatórios" });
    }

    // 🔍 Buscar usuário
    const userDB = await prisma.user.findUnique({
      where: { email },
      include: {
        class: true // 👈 se tiver relação com turma
      }
    });

    if (!userDB) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    if (!userDB.password) {
      return res.status(500).json({ message: "Usuário sem senha cadastrada" });
    }

    // 🔐 Comparar senha
    const isMatch = await bcrypt.compare(password, userDB.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Senha inválida" });
    }

    // 🔑 Gerar token
    const token = jwt.sign(
      { id: userDB.id, role: userDB.role },
      SECRET,
      { expiresIn: "7d" }
    );

    console.log("USER DB:", userDB);
console.log("HASH:", userDB.password);
    // 🚀 Resposta final
    return res.status(200).json({
      token,
      role: userDB.role,
      redirectUrl: getDashboardUrl(userDB.role),
      user: {
        id: userDB.id,
        name: userDB.name,
        email: userDB.email,
        role: userDB.role,
        classId: userDB.classId,
        className: userDB.class?.name || null // 👈 bônus profissional
      }
    });

  } catch (err) {
    console.error("Erro no login:", err);
    return res.status(500).json({ message: "Erro no servidor" });
  }
});



export default router;