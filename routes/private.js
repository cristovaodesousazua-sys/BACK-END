import express from 'express'
import { Prisma, PrismaClient } from '@prisma/client'
import auth from "../middlewares/auth.js";


const router = express.Router()
const prisma = new PrismaClient()


router.get('/listarUsuarios', auth,async (req,res) =>{
    try{
        const users = await prisma.user.findMany();
        res.status(200).json({message: "Ususarios listados com sucesso",users })
   }catch (err) {
    console.error("Erro ao listar usuários:", err); // <-- log detalhado
    res.status(500).json({ 
      message: 'Falha no servidor',
      error: err.message // <-- mostra a mensagem real
    });
  }
});

export default router