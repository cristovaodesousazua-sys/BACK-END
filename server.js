import 'dotenv/config';
import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import auth from './middlewares/auth.js';
import cors from 'cors';

import userRoutes from "./routes/userRoutes.js";
import classesRoutes from './routes/classesRoutes.js';
import studentsByClass from './routes/stundentsByClass.js';
import publicRoutes from './routes/public.js';
import privateRoutes from './routes/private.js';
import professorsRoutes from './routes/professorsRoutes.js';
import studentsRoutes from './routes/studentsRoutes.js';
import gradeRoutes from './routes/gradeRoutes.js';


const app = express();

app.use(express.json());
app.use(cors());

// ROTAS PRINCIPAIS
app.use('/api/classes', classesRoutes);
app.use('/api/classes', studentsByClass);
app.use('/api/students', gradeRoutes);
app.use('/api/professors', professorsRoutes);
app.use('/api/students', studentsRoutes);

// ROTAS AUXILIARES
app.use('/', publicRoutes);
app.use('/', auth, privateRoutes);
app.use('/users', userRoutes);

const SECRET = process.env.SECRET;

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});