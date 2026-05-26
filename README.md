<div align="center">

# 🤖 chatBot_ST

**An intelligent conversational agent built for academic purposes**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

</div>

---

## 📖 About the Project

**chatBot_ST** is a full-stack chatbot that integrates the **Google Gemini** API for intelligent response generation and **MongoDB** for data persistence. The project was developed for academic purposes to explore the design and implementation of modern conversational agents.

---

## 🗂️ Project Structure

```
chatBot_ST/
├── back/              # Backend logic and configuration
├── front/
│   └── agente/        # User interface (HTML, CSS, JS)
├── server.js          # Main Express server
├── package.json       # Dependencies and scripts
└── .gitignore
```

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js |
| Framework | Express 5 |
| Generative AI | Google Gemini (`@google/genai`) |
| Database | MongoDB + Mongoose |
| HTTP Client | Axios |
| Environment | dotenv |
| Dev Server | Nodemon |
| Frontend | HTML · CSS · JavaScript |

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or a local MongoDB instance
- A [Google Gemini](https://aistudio.google.com/) API key

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/LuanaChavesFreire/chatBot_ST.git
cd chatBot_ST

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit the .env file with your credentials
```

### Environment Variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_key_here
MONGODB_URI=your_mongodb_uri_here
PORT=3000
```

### Running

```bash
# Development mode (with hot-reload)
npm run dev

# Or directly
node server.js
```

Open `http://localhost:3000` in your browser.

---

## 📄 License

Distributed under the **MIT** License. See the [LICENSE](./LICENSE) file for more information.

---

<div align="center">

Made with 💙 by [Luana Chaves](https://github.com/LuanaChavesFreire)

</div>