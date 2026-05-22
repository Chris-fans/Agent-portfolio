import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const PORT = 3000;

// Initialize GoogleGenAI securely on the server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();

  // Parse incoming JSON payloads
  app.use(express.json());

  // API proxy route for Gemini Chat to keep API keys secure and clean
  app.post('/api/chat', async (req, res) => {
    try {
      const { contents, systemInstruction } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is missing from environment. Please set it in Settings > Secrets." 
        });
      }

      console.log("[Server API] Proceeding with Gemini request...");
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("[Server API] Error calling Gemini API:", error);
      res.status(500).json({ error: error.message || "Internal server error during chat request." });
    }
  });

  // Vite middleware for development or fallback static handler for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Agent Server] Running at http://localhost:${PORT}`);
  });
}

startServer();
