import { handleChatRequest } from "../server/chatHandler";

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body =
    typeof req.body === "string"
      ? (JSON.parse(req.body || "{}") as { messages?: unknown })
      : ((req.body || {}) as { messages?: unknown });

  const result = await handleChatRequest(body.messages, process.cwd());
  return res.status(200).json(result);
}
