import express from "express";
import cors from "cors";
import conectBD from "./config/dbConnect.js";
import routes from "./routes/index.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conectar ao banco
try {
    await conectBD();
} catch (erro) {
    console.error("❌ Falha ao iniciar servidor:", erro.message);
    process.exit(1);
}

// Rotas
routes(app);

export default app;