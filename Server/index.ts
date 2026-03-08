// server/index.ts
import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY="AIzaSyCwUcgnsU82vCV9GeJ0ZZIyR6_e-xPErgQ");

app.post("/api/chat", async (req, res) => {
  const { prompt } = req.body;
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const response = await model.generateText({ input: prompt });
    res.json({ answer: response.output_text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get response" });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));