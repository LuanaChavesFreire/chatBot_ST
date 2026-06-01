import app from "./app.js";
import { conectBD } from "./config/dbConnect.js";

try {
    await conectBD();
    app.listen(3000, () => console.log("Servidor rodando"));
} catch (erro) {
    console.error("Falha ao iniciar servidor:", erro.message);
    process.exit(1);
}