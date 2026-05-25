import { GoogleGenAI } from "@google/genai";
import SYSTEM_PROMPT from "./prompt.js";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = genAI.models;

export { model, genAI, SYSTEM_PROMPT };