// 예약표 로그인(2026-12-23): 비밀번호는 서버에서만 확인하고, 맞으면 그 기기에 1년짜리 쿠키를 준다(쓸 때마다 다시 1년).
// 모든 기기를 한 번에 로그아웃시키려면 VERSION 숫자를 올린다. 비밀번호를 바꾸면 PASS_HASH도 새로 만든다.
import type { VercelRequest, VercelResponse } from "@vercel/node";
import crypto from "crypto";

const VERSION = "1";
const PASS_SALT = "84f61bd8d3c0ae351fcadd50044181c0";
const PASS_HASH = "719463a70d90a4b77bca64e28f23fe508dd6545db9786f2b7ae3e6f91f182fdb";
const COOKIE = "gn_sess";
const YEAR = 365 * 24 * 60 * 60;

const sign = (exp: string) =>
  crypto.createHmac("sha256", process.env.SUPABASE_SERVICE_ROLE_KEY!).update(`gn-schedule:${VERSION}:${exp}`).digest("hex");
const same = (a: string, b: string) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

export function checkPassword(pw: unknown): boolean {
  if (typeof pw !== "string" || !pw || pw.length > 100) return false;
  return same(crypto.scryptSync(pw, PASS_SALT, 32).toString("hex"), PASS_HASH);
}

export function startSession(res: VercelResponse) {
  const exp = String(Math.floor(Date.now() / 1000) + YEAR);
  res.setHeader("Set-Cookie", `${COOKIE}=${exp}.${sign(exp)}; Path=/; Max-Age=${YEAR}; HttpOnly; Secure; SameSite=Lax`);
}

/** 로그인된 기기인지 확인하고, 맞으면 유지 기간을 다시 1년으로 늘린다. */
export function hasSession(req: VercelRequest, res: VercelResponse): boolean {
  const raw = (req.headers.cookie ?? "").split(/;\s*/).find((c) => c.startsWith(COOKIE + "="))?.slice(COOKIE.length + 1) ?? "";
  const [exp, sig] = raw.split(".");
  if (!exp || !sig || !(Number(exp) > Date.now() / 1000) || !same(sig, sign(exp))) return false;
  startSession(res);
  return true;
}

/** 로그인하지 않은 사람에게는 전화번호 칸과 글 속 휴대폰 번호를 가린다. */
export function publicView<T extends Record<string, unknown>>(row: T): T {
  const mask = (v: unknown) => (typeof v === "string" ? v.replace(/01[016789][-. )]*\d{3,4}[-. ]*\d{4}/g, "(번호 가림)") : v);
  return { ...row, phone: null, name: mask(row.name), notes: mask(row.notes) };
}
