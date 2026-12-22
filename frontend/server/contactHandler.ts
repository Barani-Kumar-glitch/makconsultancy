import { DEFAULT_SITE_SETTINGS } from "../src/data/fallbackData";
import { getEnvMap } from "./envLoader";

export interface ContactSubmissionResult {
  ok: boolean;
  delivered: boolean;
  provider: "resend" | "web3forms" | "none";
  recipient: string;
}

function formatBodyLines(fields: Record<string, unknown>): string {
  return Object.entries(fields)
    .filter(([k, v]) => k !== "website_hp" && v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${String(v)}`)
    .join("\n");
}

export async function handleContactRequest(
  rawBody: unknown,
  baseDir = process.cwd()
): Promise<ContactSubmissionResult> {
  const recipient = DEFAULT_SITE_SETTINGS.email;
  const body =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : {};

  if (body.website_hp) {
    throw new Error("Spam submission detected.");
  }

  const subjectLabel = String(body.source || "Contact Form").replace(/\//g, "").trim() || "Contact Form";
  const replyTo = typeof body.email === "string" ? body.email.trim() : "";
  const senderName = typeof body.full_name === "string" ? body.full_name.trim() : "Website Visitor";
  const cleanFields: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(body)) {
    if (k === "website_hp" || k === "source") continue;
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      cleanFields[k] = String(v).trim().slice(0, 4000);
    }
  }

  const env = getEnvMap(baseDir);
  const textBody = formatBodyLines(cleanFields);

  const resendKey = env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL || "MAK Website <onboarding@resend.dev>",
        to: [recipient],
        reply_to: replyTo || undefined,
        subject: `[MAK Website] ${subjectLabel} from ${senderName}`,
        text: textBody,
      }),
    });
    if (res.ok) {
      return { ok: true, delivered: true, provider: "resend", recipient };
    }
  }

  const web3FormsKey = env.WEB3FORMS_ACCESS_KEY;
  if (web3FormsKey) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject: `[MAK Website] ${subjectLabel} from ${senderName}`,
        from_name: senderName,
        replyto: replyTo || recipient,
        ...cleanFields,
      }),
    });
    if (res.ok) {
      return { ok: true, delivered: true, provider: "web3forms", recipient };
    }
  }

  return { ok: true, delivered: false, provider: "none", recipient };
}
