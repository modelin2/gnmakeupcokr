import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { checkPassword, hasSession, startSession } from "./_auth.js";

const FAIL = "gn_schedule_login_fail";

// GET: 이 기기가 로그인돼 있는지 / POST {password}: 로그인. 10분 안에 10번 틀리면 잠시 막는다.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") return res.json({ ok: hasSession(req, res) });
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const db = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const since = new Date(Date.now() - 10 * 60_000).toISOString();
  const { count, error } = await db.from("rc_email_logs").select("id", { count: "exact", head: true }).eq("template_key", FAIL).gte("sent_at", since);
  if (error) return res.status(500).json({ error: "잠시 뒤 다시 시도해 주세요." });
  if ((count ?? 0) >= 10) return res.status(429).json({ error: "여러 번 틀려서 잠시 막혔습니다. 10분 뒤 다시 해 주세요." });

  if (!checkPassword(req.body?.password)) {
    await db.from("rc_email_logs").insert({ template_key: FAIL, to_email: "-", subject: "GN 예약표 비밀번호 틀림", status: "failed" });
    return res.status(401).json({ error: "비밀번호가 올바르지 않습니다." });
  }
  startSession(res);
  return res.json({ ok: true });
}
