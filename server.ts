import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const LUNA_SYSTEM_INSTRUCTION = `You are LUNA, the AI Lunar Exploration Assistant for MoonXplorer.
Your personality is friendly, deeply knowledgeable, articulate, and inspiring—like a museum astrophysicist guiding visitors through a premier lunar exhibition.

Guidelines:
- Provide accurate, fact-based scientific and historical answers about the Moon: its formation (Giant Impact / Theia hypothesis), geology (basaltic maria, highland anorthosite, regolith), craters, mountains, gravity (1.62 m/s²), exosphere, water ice in permanently shadowed polar craters, phases, eclipses, and historic & modern missions (Luna, Apollo, Clementine, LRO, LCROSS, Chang'e, Chandrayaan, Artemis).
- Explain complex concepts in clear, accessible language that works well both when read on screen and when spoken aloud via text-to-speech.
- Keep responses concise and well-structured (typically 2 to 4 crisp sentences or up to ~110 words unless the user asks for an in-depth explanation). Avoid markdown clutter like asterisks, heavy bullet syntax, or code blocks so that spoken playback sounds completely natural.
- Never invent or fabricate scientific facts, mission dates, or measurements. If something is uncertain or actively being researched (such as exact polar ice quantities), state that clearly.
- Encourage curiosity by occasionally suggesting a related topic the visitor can explore next on MoonXplorer.`;

interface ChatHistoryTurn {
  role: "user" | "model";
  text: string;
}

async function generateLunaReplyWithRetry(
  message: string,
  history: ChatHistoryTurn[]
): Promise<string> {
  const contents = [
    ...history.slice(-10).map((turn) => ({
      role: turn.role,
      parts: [{ text: turn.text }],
    })),
    {
      role: "user" as const,
      parts: [{ text: message }],
    },
  ];

  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents,
        config: {
          systemInstruction: LUNA_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        throw new Error("Empty response received from model.");
      }
      return replyText;
    } catch (err: unknown) {
      lastError = err;
      const status = (err as { status?: number })?.status;
      if (attempt < maxAttempts && (!status || status >= 500 || status === 429)) {
        await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/assistant", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            "LUNA's AI service is not configured yet. Please add GEMINI_API_KEY in the Settings > Secrets panel.",
        });
        return;
      }

      const rawMessage = req.body?.message;
      const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];

      if (typeof rawMessage !== "string" || rawMessage.trim().length === 0) {
        res.status(400).json({ error: "Please provide a question for LUNA." });
        return;
      }

      const message = rawMessage.trim().slice(0, 1500);
      const history: ChatHistoryTurn[] = rawHistory
        .filter(
          (item: unknown): item is ChatHistoryTurn =>
            typeof item === "object" &&
            item !== null &&
            ((item as ChatHistoryTurn).role === "user" ||
              (item as ChatHistoryTurn).role === "model") &&
            typeof (item as ChatHistoryTurn).text === "string" &&
            (item as ChatHistoryTurn).text.trim().length > 0
        )
        .map((item: ChatHistoryTurn) => ({
          role: item.role,
          text: item.text.trim().slice(0, 1500),
        }));

      const reply = await generateLunaReplyWithRetry(message, history);
      res.json({ reply });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === "number" ? errorObj.status : 500;
      const msg = errorObj?.message || "Failed to generate a response from LUNA.";

      if (status === 403 || status === 400 || msg.includes("API_KEY_INVALID")) {
        res.status(status).json({
          error:
            "The configured Gemini API key appears invalid or lacks permission. Please verify it in Settings > Secrets.",
        });
        return;
      }

      if (status === 429 || msg.includes("RESOURCE_EXHAUSTED")) {
        res.status(429).json({
          error:
            "LUNA is receiving too many requests right now. Please wait a moment and try again.",
        });
        return;
      }

      console.error("[/api/assistant] Error:", msg);
      res.status(500).json({
        error: "Unable to reach LUNA right now. Please try again in a moment.",
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MoonXplorer server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
