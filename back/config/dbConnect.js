import mongoose from "mongoose";

async function conectBD() {
    try {
        await mongoose.connect(process.env.DB_CONNECTION_STRING);
        console.log("MongoDB conectado com sucesso");
        return mongoose.connection;
    } catch (erro) {
        console.error("Erro ao conectar MongoDB:", erro.message);
        throw erro;
    }
}

export default conectBD;