import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildLeadPayload,
  clientIdFromCookie,
  sendServerLead,
  sessionIdFromCookie,
} from "../lib/ga4Server";

const MID = "G-ABC123XYZ";
const COOKIE = "foo=bar; _ga=GA1.1.123456789.1733400000; _ga_ABC123XYZ=GS2.1.s1733500000$o3$g1$t1733500100$j0$l0$h0";

describe("ga4Server cookie parsing", () => {
  it("reads client_id from _ga", () => {
    assert.equal(clientIdFromCookie(COOKIE), "123456789.1733400000");
    assert.equal(clientIdFromCookie("x=1"), null);
    assert.equal(clientIdFromCookie(null), null);
    assert.equal(clientIdFromCookie("_ga=garbage"), null);
  });
  it("reads session_id from GS2 and GS1 stream cookies", () => {
    assert.equal(sessionIdFromCookie(COOKIE, MID), "1733500000");
    assert.equal(sessionIdFromCookie("_ga_ABC123XYZ=GS1.1.1733600000.3.1.1733600100.0.0.0", MID), "1733600000");
    assert.equal(sessionIdFromCookie("_ga_OTHER=GS1.1.1.1.1", MID), null);
  });
});

describe("buildLeadPayload", () => {
  it("builds generate_lead with method, form_name, lead_id and the visitor's ids", () => {
    const p = buildLeadPayload(
      { cookieHeader: COOKIE, method: "form", formName: "contact", leadId: "lead-1", isTest: false, pageLocation: "https://www.example.com/" },
      MID,
    );
    assert.equal(p.client_id, "123456789.1733400000");
    assert.equal(p.events.length, 1);
    assert.equal(p.events[0]!.name, "generate_lead");
    const e = p.events[0]!.params;
    assert.equal(e.method, "form");
    assert.equal(e.form_name, "contact");
    assert.equal(e.lead_id, "lead-1");
    assert.equal(e.session_id, "1733500000");
    assert.equal(e.lead_source, "server");
    assert.equal(e.page_location, "https://www.example.com/");
    assert.equal(e.debug_mode, undefined);
  });
  it("falls back to a random client_id and lead_id without cookies", () => {
    const p = buildLeadPayload({ cookieHeader: null, method: "form", formName: "booking", isTest: false }, MID);
    assert.match(p.client_id, /^\d+\.\d+$/);
    assert.ok(String(p.events[0]!.params.lead_id).length > 10);
    assert.equal(p.events[0]!.params.session_id, undefined);
  });
  it("a test lead NEVER sends generate_lead", () => {
    const p = buildLeadPayload({ cookieHeader: COOKIE, method: "form", formName: "contact", isTest: true }, MID);
    assert.equal(p.events[0]!.name, "cjp_test_lead");
    assert.equal(p.events[0]!.params.debug_mode, 1);
  });
});

describe("sendServerLead", () => {
  const realFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = realFetch;
    delete process.env.GA4_MEASUREMENT_ID;
    delete process.env.GA4_MP_API_SECRET;
  });

  it("sends nothing when not configured (previews, local)", async () => {
    let calls = 0;
    globalThis.fetch = (async () => {
      calls++;
      return new Response("");
    }) as typeof fetch;
    const r = await sendServerLead({ cookieHeader: null, method: "form", formName: "contact", isTest: false });
    assert.deepEqual(r, { sent: false, reason: "not configured" });
    assert.equal(calls, 0);
  });

  it("real lead: one /mp/collect call with generate_lead", async () => {
    process.env.GA4_MEASUREMENT_ID = MID;
    process.env.GA4_MP_API_SECRET = "s3cret";
    const urls: string[] = [];
    const bodies: string[] = [];
    globalThis.fetch = (async (url: string, init: RequestInit) => {
      urls.push(String(url));
      bodies.push(String(init.body));
      return new Response(null, { status: 204 });
    }) as typeof fetch;
    const r = await sendServerLead({ cookieHeader: COOKIE, method: "form", formName: "contact", leadId: "L1", isTest: false });
    assert.equal(urls.length, 1);
    assert.match(urls[0]!, /^https:\/\/www\.google-analytics\.com\/mp\/collect\?measurement_id=G-ABC123XYZ&api_secret=s3cret$/);
    assert.equal(JSON.parse(bodies[0]!).events[0].name, "generate_lead");
    assert.deepEqual(r, { sent: true, event: "generate_lead", status: 204 });
  });

  it("test lead: validates generate_lead on /debug, records only cjp_test_lead", async () => {
    process.env.GA4_MEASUREMENT_ID = MID;
    process.env.GA4_MP_API_SECRET = "s3cret";
    const seen: { url: string; name: string }[] = [];
    globalThis.fetch = (async (url: string, init: RequestInit) => {
      seen.push({ url: String(url), name: JSON.parse(String(init.body)).events[0].name });
      return String(url).includes("/debug/")
        ? new Response(JSON.stringify({ validationMessages: [] }), { status: 200 })
        : new Response(null, { status: 204 });
    }) as typeof fetch;
    const r = await sendServerLead({ cookieHeader: null, method: "form", formName: "contact", isTest: true });
    assert.equal(seen.length, 2);
    assert.ok(seen[0]!.url.includes("/debug/mp/collect"));
    assert.equal(seen[0]!.name, "generate_lead");
    assert.ok(!seen[1]!.url.includes("/debug/"));
    assert.equal(seen[1]!.name, "cjp_test_lead");
    assert.deepEqual(r, { sent: true, event: "cjp_test_lead", status: 204, validation: [] });
  });

  it("never throws when GA is down", async () => {
    process.env.GA4_MEASUREMENT_ID = MID;
    process.env.GA4_MP_API_SECRET = "s3cret";
    globalThis.fetch = (async () => {
      throw new Error("network");
    }) as typeof fetch;
    const r = await sendServerLead({ cookieHeader: null, method: "form", formName: "contact", isTest: false });
    assert.deepEqual(r, { sent: false, reason: "request failed" });
  });
});
