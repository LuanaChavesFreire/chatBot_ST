import "dotenv/config";
import express from "express";
import cors from "cors";
import axios from "axios";
import app from "./back/app.js";

const PORT = process.env.PORT || 3001;

app.listen(process.env.PORT, () => {
  console.log(`🤖 Agente rodando em http://localhost:${process.env.PORT}`);
});