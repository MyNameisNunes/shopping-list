import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import path from 'path';
import shoppingRoutes from './routes/shoppingRoutes';
import env from 'dotenv';
import { errorHandler } from './middlewares/errorHandler';

env.config();

const Port = process.env.PORT || 3000;
const MongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/shopping-list';

const app = express();
const PORT = 3000;
const MONGO_URI = 'mongodb://localhost:27017/shopping-list';




// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve os arquivos do frontend (pasta public)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rotas da API
app.use('/api/items', shoppingRoutes);

// Conecta ao MongoDB e sobe o servidor
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB conectado com sucesso!');
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err: Error) => {
    console.error('Erro ao conectar no MongoDB:', err.message);
  });
  
// Middleware de tratamento de erros
app.use(errorHandler);