import fs from "node:fs";
import path from "node:path";

export function readEnvFiles(dirs: string[]): Record<string, string> {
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

export function getEnvMap(baseDir: string): Record<string, string> {
  const fileVars = readEnvFiles([path.resolve(baseDir, ".."), baseDir]);
  const merged: Record<string, string> = { ...fileVars };
  for (const [k, v] of Object.entries(process.env)) {
    if (typeof v === "string" && v.trim()) {
      merged[k] = v.trim();
    }
  }
  return merged;
}
