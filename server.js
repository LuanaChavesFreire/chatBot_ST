import "dotenv/config";
import express from "express";
import cors from "cors";
import axios from "axios";
import app from "./back/app.js";

const PORT = process.env.PORT || 3001;


// const SYSTEM_PROMPT = `
// Você é um Agente de IA inteligente.

// Você pode:
// - Conversar naturalmente
// - Usar ferramentas quando necessário

// TOOLS DISPONÍVEIS:
// 1. getTime → retorna horário atual
// 2. calculate(expression) → faz cálculos

// Quando precisar usar uma ferramenta, responda no formato:
// TOOL: nome_da_tool | argumento

// Exemplo:
// TOOL: calculate | 2+2

// Caso contrário, responda normalmente.
// `;

app.listen(process.env.PORT, () => {
  console.log(`🤖 Agente rodando em http://localhost:${process.env.PORT}`);
});