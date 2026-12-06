// lib/ga4Server.ts — CJP server-side GA4 lead v1.0.0 (2026-12-06, skills repo
// new-client-build/assets/attribution). Copy VERBATIM to lib/ga4Server.ts.
// v1.0.1 (2026-12-06): index-safe for tsconfig noUncheckedIndexedAccess; same behaviour.
// SERVER ONLY: reads GA4_MP_API_SECRET. Never import it from a "use client" file.
//
// Why: the browser's generate_lead was lost on real leads (TNL Detailing 12/2 + 12/6 2026
// reached Signal, GA4 recorded 0 since 11/16): iOS/ad-blockers block gtag and the
// event races router.push("/thank-you"). The API route KNOWS a lead was
// delivered, so it reports it to GA4 itself via the Measurement Protocol.
//
// ONE source of truth for the count: the SERVER sends `generate_lead` (the key
// event). The browser fires `generate_lead_client` (the form success handler), kept only
// as a debugging/attribution cross-check and never marked a key event. The
// server event carries the visitor's client_id (from the _ga cookie) and
// session_id (from the _ga_<stream> cookie) when present, so GA4 joins it to the
// same session and source/medium; with no cookie a random client_id is used.
//
// Test leads (lib/testLead.ts) never send generate_lead. They send
// `cjp_test_lead` with debug_mode (visible in GA4 DebugView/Realtime, not a key
// event) AND validate the real generate_lead payload against /debug/mp/collect,
// so a house test lead proves the whole path without counting a lead.
//
// Env (Vercel PRODUCTION only, so previews send nothing):
//   GA4_MEASUREMENT_ID  e.g. G-XXXXXXX (the web stream's id)
//   GA4_MP_API_SECRET   Admin > Data streams > stream > Measurement Protocol API secrets

import { randomUUID } from "node:crypto";

export type ServerLeadInput = {
  /** The request's Cookie header (null when none). */
  cookieHeader: string | null;
  /** GA4 `method`: "form" | "chat" | "booking" | ... */
  method: string;
  /** Which form: contact, detail-club, refer, chat_widget, booking, quote-request. */
  formName: string;
  /** Dedupe id: the CRM lead id, else a booking reference, else random. */
  leadId?: string | null;
  isTest: boolean;
  /** Full URL of the page the lead came from (GA4 page_location). */
  pageLocation?: string;
};

export type Ga4Payload = {
  client_id: string;
  events: { name: string; params: Record<string, string | number> }[];
};

export type Ga4Result =
  | { sent: false; reason: string }
  | { sent: true; event: string; status: number; validation?: string[] };

/** "GA1.1.123456789.1700000000" -> "123456789.1700000000". */
export function clientIdFromCookie(cookieHeader: string | null): string | null {
  const raw = readCookie(cookieHeader, "_ga");
  if (!raw) return null;
  const m = /^GA\d\.\d+\.(\d+\.\d+)$/.exec(raw);
  return m?.[1] ?? null;
}

/**
 * Session id from the stream cookie `_ga_<ID without "G-">`.
 * GS1: "GS1.1.1733500000.3.1.1733500100.0.0.0" -> "1733500000"
 * GS2: "GS2.1.s1733500000$o3$g1$t1733500100$j0$l0$h0" -> "1733500000"
 */
export function sessionIdFromCookie(cookieHeader: string | null, measurementId: string): string | null {
  const raw = readCookie(cookieHeader, `_ga_${measurementId.replace(/^G-/, "")}`);
  if (!raw) return null;
  const gs2 = /^GS2\.\d+\.s(\d+)/.exec(raw);
  if (gs2?.[1]) return gs2[1];
  const gs1 = /^GS1\.\d+\.(\d+)\./.exec(raw);
  return gs1?.[1] ?? null;
}

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i < 0) continue;
    if (part.slice(0, i).trim() === name) {
      try {
        return decodeURIComponent(part.slice(i + 1).trim());
      } catch {
        return part.slice(i + 1).trim();
      }
    }
  }
  return null;
}

function randomClientId(): string {
  const n = Math.floor(Math.random() * 2_000_000_000) + 1;
  return `${n}.${Math.floor(Date.now() / 1000)}`;
}

/** Pure: builds the MP body. Test leads get `cjp_test_lead` + debug_mode, never generate_lead. */
export function buildLeadPayload(input: ServerLeadInput, measurementId: string): Ga4Payload {
  const clientId = clientIdFromCookie(input.cookieHeader) ?? randomClientId();
  const sessionId = sessionIdFromCookie(input.cookieHeader, measurementId);
  const params: Record<string, string | number> = {
    method: input.method.slice(0, 100),
    form_name: input.formName.slice(0, 100),
    lead_id: (input.leadId || randomUUID()).slice(0, 100),
    lead_source: "server",
    engagement_time_msec: 1,
  };
  if (sessionId) params.session_id = sessionId;
  if (input.pageLocation) params.page_location = input.pageLocation.slice(0, 1000);
  if (input.isTest) params.debug_mode = 1;
  return {
    client_id: clientId,
    events: [{ name: input.isTest ? "cjp_test_lead" : "generate_lead", params }],
  };
}

/**
 * Report a delivered lead to GA4. Best-effort: 3 s timeout, never throws, so
 * analytics can never fail a lead. Call it only AFTER the lead was delivered
 * (owner emailed) and never for honeypot/guard-blocked submissions.
 */
export async function sendServerLead(input: ServerLeadInput): Promise<Ga4Result> {
  const measurementId = process.env.GA4_MEASUREMENT_ID?.trim() ?? "";
  const secret = process.env.GA4_MP_API_SECRET?.trim() ?? "";
  if (!measurementId.startsWith("G-") || !secret) return { sent: false, reason: "not configured" };

  const payload = buildLeadPayload(input, measurementId);
  const qs = `measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(secret)}`;
  try {
    let validation: string[] | undefined;
    if (input.isTest) {
      // Validate what a REAL lead would send, without recording it.
      const real = buildLeadPayload({ ...input, isTest: false }, measurementId);
      real.client_id = payload.client_id;
      const v = await fetch(`https://www.google-analytics.com/debug/mp/collect?${qs}`, {
        method: "POST",
        body: JSON.stringify(real),
        signal: AbortSignal.timeout(3_000),
      });
      const vj = (await v.json().catch(() => ({}))) as { validationMessages?: { description?: string }[] };
      validation = (vj.validationMessages ?? []).map((m) => m.description ?? "unknown");
    }
    const res = await fetch(`https://www.google-analytics.com/mp/collect?${qs}`, {
      method: "POST",
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(3_000),
    });
    const ev = payload.events[0]!;
    const event = ev.name;
    console.log(`[ga4] ${event} ${input.formName} lead=${ev.params.lead_id} status=${res.status}`);
    return { sent: true, event, status: res.status, ...(validation ? { validation } : {}) };
  } catch (err) {
    console.error("[ga4] MP send failed (non-fatal):", err);
    return { sent: false, reason: "request failed" };
  }
}
