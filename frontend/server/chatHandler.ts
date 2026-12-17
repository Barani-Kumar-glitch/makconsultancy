import fs from "node:fs";
import path from "node:path";
import {
  MAK_SYSTEM_PROMPT,
  generateLocalMakReply,
  type ChatMessage,
} from "../src/lib/makKnowledge";

interface ResolvedProvider {
  provider: "gemini" | "groq" | "openai";
  apiKey: string;
}

function readEnvFiles(dirs: string[]): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const dir of dirs) {
    for (const file of [".env", ".env.local"]) {
      const fullPath = path.join(dir, file);
      if (!fs.existsSync(fullPath)) continue;
      try {
        const content = fs.readFileSync(fullPath, "utf8");
        for (const rawLine of content.split(/\r?\n/)) {
          const line = rawLine.trim();
          if (!line || line.startsWith("#")) continue;
          const eqIdx = line.indexOf("=");
          if (eqIdx <= 0) continue;
          const key = line.slice(0, eqIdx).trim();
          const val = line
            .slice(eqIdx + 1)
            .trim()
            .replace(/^["']|["']$/g, "");
          if (key && val) vars[key] = val;
        }
      } catch {
        // Ignore unreadable .env files
      }
    }
  }
  return vars;
}

function getEnvMap(baseDir: string): Record<string, string> {
  const fileVars = readEnvFiles([path.resolve(baseDir, ".."), baseDir]);
  const merged: Record<string, string> = { ...fileVars };
  for (const [k, v] of Object.entries(process.env)) {
    if (typeof v === "string" && v.trim()) {
      merged[k] = v.trim();
    }
  }
  return merged;
}

function resolveProvider(env: Record<string, string>): ResolvedProvider | null {
  const geminiKey =
    env.GEMINI_API_KEY ||
    env.GOOGLE_API_KEY ||
    env.GOOGLE_GEMINI_API_KEY ||
    env.VITE_GEMINI_API_KEY;

  if (geminiKey) {
    return { provider: "gemini", apiKey: geminiKey };
  }

  const groqKey = env.GROQ_API_KEY;
  if (groqKey) {
    return { provider: "groq", apiKey: groqKey };
  }

  const openAiKey = env.OPENAI_API_KEY;
  if (openAiKey) {
    if (openAiKey.startsWith("AIza")) {
      return { provider: "gemini", apiKey: openAiKey };
    }
    if (openAiKey.startsWith("gsk_")) {
      return { provider: "groq", apiKey: openAiKey };
    }
    return { provider: "openai", apiKey: openAiKey };
  }

  return null;
}

async function callGemini(apiKey: string, messages: ChatMessage[]): Promise<string> {
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: MAK_SYSTEM_PROMPT }] },
    contents,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 900,
    },
  });

  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  let lastStatus = 0;

  for (const model of models) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body,
      }
    );

    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || "")
        .join("")
        .trim();
      if (text) return text;
    }

    lastStatus = res.status;
    if (res.status !== 404) break;
  }

  throw new Error(`Gemini request failed (${lastStatus})`);
}

async function callOpenAICompatible(
  url: string,
  model: string,
  apiKey: string,
  messages: ChatMessage[]
): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_tokens: 900,
      messages: [
        { role: "system", content: MAK_SYSTEM_PROMPT },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`AI provider request failed (${res.status})`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("Empty AI response");
  return text;
}

export async function handleChatRequest(
  rawMessages: unknown,
  baseDir = process.cwd()
): Promise<{ reply: string; mode: "ai" | "local"; provider: string }> {
  const sanitized: ChatMessage[] = Array.isArray(rawMessages)
    ? rawMessages
        .filter(
          (m): m is ChatMessage =>
            Boolean(m) &&
            typeof m === "object" &&
            ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
            typeof (m as ChatMessage).content === "string" &&
            (m as ChatMessage).content.trim().length > 0
        )
        .slice(-12)
        .map((m) => ({
          role: m.role,
          content: m.content.trim().slice(0, 2000),
        }))
    : [];

  const lastUser = [...sanitized].reverse().find((m) => m.role === "user")?.content || "";
  if (!lastUser) {
    return {
      reply: generateLocalMakReply("overview"),
      mode: "local",
      provider: "mak-knowledge-base",
    };
  }

  const env = getEnvMap(baseDir);
  const resolved = resolveProvider(env);

  if (!resolved) {
    return {
      reply: generateLocalMakReply(lastUser),
      mode: "local",
      provider: "mak-knowledge-base",
    };
  }

  try {
    let reply = "";
    if (resolved.provider === "gemini") {
      reply = await callGemini(resolved.apiKey, sanitized);
    } else if (resolved.provider === "groq") {
      reply = await callOpenAICompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        "llama-3.3-70b-versatile",
        resolved.apiKey,
        sanitized
      );
    } else {
      reply = await callOpenAICompatible(
        "https://api.openai.com/v1/chat/completions",
        "gpt-4o-mini",
        resolved.apiKey,
        sanitized
      );
    }

    return {
      reply,
      mode: "ai",
      provider: resolved.provider,
    };
  } catch {
    return {
      reply: generateLocalMakReply(lastUser),
      mode: "local",
      provider: "mak-knowledge-base",
    };
  }
}
