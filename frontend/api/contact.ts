import { handleContactRequest } from "../server/contactHandler";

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

  try {
    const body =
      typeof req.body === "string" ? (JSON.parse(req.body || "{}") as unknown) : req.body;
    const result = await handleContactRequest(body, process.cwd());
    return res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid contact submission";
    return res.status(400).json({ error: message });
  }
}
