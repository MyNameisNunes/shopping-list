# 🛒 Lista de Compras

Aplicação CRUD de lista de compras desenvolvida com **TypeScript**, **Express** e **MongoDB**.

Projeto desenvolvido para a disciplina **Desenvolvimento Web III — Fatec**.

---

## 🚀 Tecnologias

- [Node.js](https://nodejs.org) v18+
- [TypeScript](https://www.typescriptlang.org) 5.x
- [Express](https://expressjs.com) 4.x
- [Mongoose](https://mongoosejs.com) 8.x
- [MongoDB](https://www.mongodb.com) 6+

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado na sua máquina:

- **Node.js** → https://nodejs.org *(versão LTS recomendada)*
- **MongoDB Community Server** → https://www.mongodb.com/try/download/community
  - Durante a instalação no Windows, marque:
    - ✅ Install MongoDB as a Service
    - ✅ Install MongoDB Compass

Verifique as instalações:

```bash
node --version   # v18.x ou superior
npm --version    # v9.x ou superior
```

---

## 📁 Estrutura do Projeto

```
shopping-list/
├── src/
│   ├── controllers/
│   │   └── shoppingController.ts  # Lógica do CRUD
│   ├── models/
│   │   └── ShoppingItem.ts        # Model do Mongoose
│   ├── routes/
│   │   └── shoppingRoutes.ts      # Rotas da API
│   └── server.ts                  # Ponto de entrada
├── public/
│   └── index.html                 # Frontend
├── tsconfig.json
└── package.json
```

---

## ⚙️ Instalação

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/shopping-list.git
cd shopping-list
```

2. Instale as dependências:

```bash
npm install
```

---

## ▶️ Rodar o Projeto

1. Certifique-se de que o **MongoDB está rodando** na sua máquina.

   No Windows (PowerShell como Administrador):
   ```bash
   Start-Service -Name MongoDB
   ```

2. Inicie o servidor:

```bash
npm run dev
```

3. Acesse no navegador:

```
http://localhost:3000
```

Você deve ver no terminal:
```
✅ MongoDB conectado com sucesso!
🚀 Servidor rodando em http://localhost:3000
```

---

## 🔌 Endpoints da API

| Método   | URL                | Descrição               |
|----------|--------------------|-------------------------|
| `GET`    | `/api/items`       | Lista todos os itens    |
| `POST`   | `/api/items`       | Cria um novo item       |
| `PUT`    | `/api/items/:id`   | Atualiza um item        |
| `DELETE` | `/api/items/:id`   | Remove um item          |

### Exemplo de body (POST / PUT)

```json
{
  "name": "Coca-Cola",
  "price": 5.50
}
```

---

## 📜 Scripts

| Comando         | Descrição                                      |
|-----------------|------------------------------------------------|
| `npm run dev`   | Inicia em modo desenvolvimento com `ts-node`   |
| `npm run build` | Compila TypeScript para JavaScript em `dist/`  |
| `npm start`     | Inicia o servidor compilado                    |

---

## 🗄️ Banco de Dados

A aplicação conecta automaticamente ao MongoDB local. O banco e a coleção são criados automaticamente na primeira execução.

- **Database:** `shopping-list`
- **Collection:** `shoppingitems`
- **URI padrão:** `mongodb://localhost:27017/shopping-list`

---

## 🐛 Problemas Comuns

**`Cannot find package.json`**
> Você está na pasta errada. Navegue até a raiz do projeto onde está o `package.json`.

**`MongoDB connection refused`**
> O MongoDB não está rodando. Execute `Start-Service -Name MongoDB` no PowerShell como Administrador.

**`Port 3000 already in use`**
> Outra aplicação está usando a porta. Troque no `server.ts`: `const PORT = 3001`.

---
