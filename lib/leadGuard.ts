/* ============================================================
   CJP lead guard — layered spam filtering for client lead forms.  v1.12.0

   SOURCE OF TRUTH: ~/.claude/skills/new-client-build/assets/lead-guard/
   Copied verbatim into each client repo as lib/leadGuard.ts.
   Fix it upstream and re-copy; never edit a client's copy in place.
   Bump LEAD_GUARD_VERSION on every change so drift is visible in a grep.

   WHY THIS EXISTS
   Contractors get buried in SEO / web-design / "we noticed your website"
   outreach through their own quote form. A honeypot alone does not stop it:
   that spam is sent by real people and headless browsers that fill visible
   fields correctly and leave hidden ones alone.

   THE LAYERS (a submission must pass ALL of them to be delivered)
     1. HONEYPOT   — hidden field; bots fill it, humans cannot see it.
     2. TIMING     — reject submissions completed in under a few seconds.
     3. GIBBERISH  — reject keyboard-mash / obviously fake names.
     4. NO MESSAGE — reject submissions that say nothing.      [opt-in]
     5. TOO SHORT  — reject messages under MIN_MESSAGE_WORDS.  [opt-in]
     6. NONSENSE   — reject messages that are mostly keyboard mash.
     7. BANNED     — reject SEO/marketing-spam signals in ANY field.

   Layers 4 and 5 are opt-in via `requireMessage` and MUST stay off wherever
   the form's message box is optional or absent. A homeowner who types "Fence"
   into an optional box is a real lead, and dropping them is far worse than
   passing a spam message through the remaining layers.

   SPAM IS NEVER HARD-FAILED. A filtered submission gets a normal-looking
   success response so bots stop retrying, but no email is sent. Every
   rejection is logged with the full payload, and the judgement-call layers
   also mail a copy to SPAM_QUARANTINE_EMAIL when it is set, because runtime
   logs roll off and that copy is what survives. A mis-caught real lead must
   always be recoverable.

   ENV (all optional — unset means "log only", which is the safe default)
     SPAM_QUARANTINE_EMAIL — mailbox that receives a copy of each filtered
       submission. Set it to Christian, not the client: it is a debugging
       surface, and pointing it at the owner just moves the spam.
     RESEND_API_KEY        — reused from the route's own config.
     Sender is read from SPAM_QUARANTINE_FROM, then QUOTE_FROM_EMAIL,
     CONTACT_FROM_EMAIL, RESEND_FROM, EMAIL_FROM — whichever the repo uses.
   ============================================================ */

import { messageIsEmpty, messageIsTooShort, messageWords } from "./messageRules";

export const LEAD_GUARD_VERSION = "1.12.0";

/* ------------------------------------------------------------------
   BANNED-PHRASE LIST  —  edit upstream, then re-copy to every client.
   Matched case-insensitively with WORD BOUNDARIES against every text field
   on the submission. Word boundaries are what make short entries safe:
   "seo" matches "SEO services" but not "Joseo". Keep entries distinctive so
   they cannot collide with legitimate trade wording, and prefer multi-word
   phrases whenever a single word is at all ambiguous.
   ------------------------------------------------------------------ */
const BANNED_PHRASES: string[] = [
  // --- SEO / link-spam outreach ---
  "seo",
  "seo audit",
  "search engine optimization",
  "search engine ranking",
  "rank your website",
  "ranking on google",
  "rank higher",
  "first page of google",
  "top of google",
  "backlink",
  "backlinks",
  "link building",
  "guest post",
  "guest posting",
  "off-page",
  "on-page seo",
  "domain authority",
  "increase traffic",
  "increase your traffic",
  "boost your traffic",
  "web traffic",
  "website traffic",
  "boost traffic",
  "drive traffic",
  "we noticed your website",
  // v1.10.0: the bare "found your website" also caught real customers ("found
  // your website on Google, need a quote"), so only the pitch follow-on is listed.
  "found your website and noticed",
  "found your website and wanted to",
  "found your website and thought",
  "visiting your website",
  "free consultation for your website",
  // --- Web / app dev outreach ---
  "web design",
  "website design",
  "website redesign",
  "web development",
  "app development",
  "mobile app",
  "dedicated developers",
  "hire developers",
  "wordpress",
  "shopify",
  // --- Agency / lead-broker outreach ---
  "digital marketing services",
  "lead generation",
  "lead generation service",
  "leads for your business",
  "verified leads",
  "b2b leads",
  "email list",
  "google ads management",
  "ppc management",
  "social media management",
  "ai automation",
  "ai agent",
  // --- Generic marketing spam ---
  "buy now",
  "limited time offer",
  "act now",
  "click here",
  "make money",
  "make money online",
  // v1.10.0: bare "work from home" caught customers giving their availability.
  "work from home opportunity",
  "work from home job",
  "work from home jobs",
  "remove me from your list",
  "unsubscribe from this list",
  // --- Crypto / finance spam ---
  "crypto",
  "cryptocurrency",
  "bitcoin",
  "forex",
  "binary options",
  "investment opportunity",
  // --- "Project collaboration" phishing (v1.4.0) ---
  // A template that reached Benrishi Electrical on 2026-09-28 and got a reply:
  // "seeking an Electrical contractor for a renovation project with obtained
  // planning permission and prepared with the necessary building control
  // diagrams ... If interested in collaborating on this project ... Please
  // respond via email". The follow-up is a PDF whose link asks you to "login
  // with your email" to view it — a credential harvest. The trade noun is
  // swapped per target, so the wording that survives across variants is what
  // is listed. "Planning permission" and "building control" are UK regulatory
  // terms no US homeowner uses; a US customer says permit and inspection.
  "planning permission",
  "building control",
  "collaborating on this project",
  "collaborate on this project",
  "respond via email",
  "login with your email",
  "log in with your email",
  // --- Drafting / rendering vendor pitch (v1.5.0) ---
  // Reached Mission Decks on 2026-10-19, submitted four times in 25 seconds:
  // "I noticed you handle a lot of projects. We can help with plan drafting
  // and 3D renderings ... We provide complete permit-ready plans from the
  // ground up and can share past work and client references." A homeowner may
  // well ask for a rendering or permit-ready plans, so only the vendor's side
  // of that sentence is listed, never the service nouns on their own.
  "plan drafting",
  "drafting services",
  "i noticed you handle",
  "we can help with plan",
  "share past work",
  "client references",
  // --- Formal "procurement inquiry" scam (v1.6.0) ---
  // Reached My Capstone Box on 2026-11-23 from a look-alike engineering-firm
  // domain (burohappolds.com): "I am writing to express my interest in your
  // company's modular building structures ... I would appreciate more
  // information about the types of modular buildings your company designs,
  // manufactures, and supplies ... I look forward to receiving your response."
  // The product list is swapped per target; the cover-letter framing is not.
  // A homeowner or GC asks for a quote, they do not write a letter of interest
  // in "your company".
  "express my interest in your company",
  "my interest in your company",
  "look forward to receiving your response",
  "your company designs, manufactures",
  // --- "Family office" investor pitch (v1.7.0) ---
  // Reached My Capstone Box twice from the same phone under different names
  // (Patricia James 2026-11-30, Dave Adams 2026-12-02), each time from a
  // throwaway team.<word>.co address: "Hey, do you guys still do office space
  // leasing? My family office is interested in backing office space rental
  // agencies and thinks this could be a very interesting conversation. Who's
  // the right person to talk to about it?" It is a loan-broker funnel; the
  // service noun is swapped per target. No customer asking for a quote says
  // "family office" or offers to back the business.
  "my family office",
  "family office is interested",
  "interested in backing",
  "a very interesting conversation",
  // --- "I already built your new website" pitch (v1.7.0) ---
  // Reached My Capstone Box 2026-12-03: "I built a new website for your
  // business. we'd host it and take care of all the design work from month to
  // month ... if it's not for you after 30 days, the site is yours to keep".
  // It dodges "web design" by saying "design work".
  "built a new website",
  "new website for your business",
  "site is yours to keep",
  "we'd host it",
  // --- AI receptionist / answering-service pitch (v1.9.0) ---
  // The most common vendor pitch through client forms by December 2026
  // ("a 24/7 receptionist specifically for your business ... We've already
  // built a working demo"; "We set up AI receptionists ... Reply with 'demo'").
  // At least five client sites got near-identical copies, often posted 5-12
  // seconds after the page loaded. v1.9.1 only removed client names from these
  // comments (the guard must not carry one client's identity into another's
  // repo); the rules are unchanged from v1.9.0. A homeowner asking for a quote never names the product, so
  // the product names are listed, plus the demo/follow-up framing.
  "ai receptionist",
  "ai receptionists",
  "24/7 receptionist",
  "virtual receptionist",
  "ai answering service",
  "ai answering",
  "ai voice agent",
  "ai phone agent",
  "ai implementation",
  "working demo",
  "personalized demo",
  "free live demo",
  "sent a note through your website",
  "rather not hear from me",
  // --- Other vendor-pitch templates seen in Signal (v1.9.0) ---
  // "I made something for <business> and wanted you to see it first"; "not
  // sure who reads these ... so I built a website for your business" (three
  // client sites, Nov 2026); a reworded family-office
  // pitch ("My partners and I are interested in backing contractors", "My
  // family office is looking for one painter to partner with"); and the paid-ads
  // agency opener "Advertising inquiry (not a project)".
  "i made something for",
  "not sure who reads these",
  "not sure who this reaches",
  "built a website for your",
  "built a website for you",
  "built you a website",
  "family office is looking",
  "advertising inquiry",
  // --- Vendor pitches that fill the form in properly (v1.10.0) ---
  // One client counted 14 pitches in 22 form leads in December 2026. They come
  // from people and browser agents that leave the honeypot empty and take their
  // time, so only the wording gives them away. Each phrase was checked against
  // 527 stored form leads across 31 workspaces and matched no customer request.
  // Mass-mail footers:
  "to unsubscribe from these emails",
  "reply stop to opt out",
  "please reply stop",
  "won't contact you again",
  "not contact you again",
  "we won't reach out again",
  "i won't reach out again",
  "not hear from us again",
  // Virtual-assistant agencies:
  "additional support in your business",
  "offload their day-to-day",
  "offload their day to day",
  "private message through your website",
  "trained virtual assistant",
  "offer virtual assistants",
  // Merchant cash advance, tax and business-sale brokers:
  "merchant cash advance",
  "mca buyout",
  "have an mca",
  "save on taxes before",
  "interested in selling your business",
  "i am a business broker",
  "i'm a business broker",
  // Google ranking and review sellers:
  "not showing up in the top",
  "top 3 google",
  "google business profile audit",
  "boost your rating",
  "remove negative reviews",
  "removal of negative reviews",
  // Software, AI and media pitches:
  "what ai could build",
  "ai labs building robots",
  "per accepted hour",
  "start your 7-day free trial",
  "start a free trial",
  "try it free for",
  "try free for",
  "unsold quotes",
  "short video ads",
  "voice messages into posted reviews",
  "publicar una noticia",
  // Drafting, steel, supplier and recruiter outreach:
  "drafting capacity",
  "pe stamping services",
  "steel shop drawings",
  "trade account setup",
  "placing construction talent",
  "with your logo and each person's name",
  // Fake-project openers that lead to a malicious file:
  "quote request attached",
  "assessing prospective partners",
  // --- Pharma / classic spam ---
  "viagra",
  "cialis",
  "casino",
  "payday loan",
];

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
const BANNED_REGEXES = BANNED_PHRASES.map(
  (p) => new RegExp("\\b" + escapeRegExp(p) + "\\b", "i")
);

// Minimum seconds a genuine human takes to fill out a form.
const MIN_FILL_SECONDS = 3;

export type SpamReason =
  | "preview-environment"
  | "honeypot"
  | "timing"
  | "gibberish-name"
  | "empty-message"
  | "too-short"
  | "nonsense"
  | "banned-phrase";

/* ---- Layer 2: timing ---------------------------------------------- */

// True if the form was submitted implausibly fast. `renderedAt` is the
// client's Date.now() when the form mounted. FAILS OPEN: a missing value or a
// negative elapsed time (clock skew) is never flagged, so a form that
// has not been wired up yet skips the layer instead of rejecting everyone. A
// browser that fills the whole form in one tap can still trip it, which is why
// a timing rejection is copied to the quarantine mailbox.
function isTooFast(renderedAt: unknown, minSeconds: number): boolean {
  const at = Number(renderedAt);
  if (!Number.isFinite(at) || at <= 0) return false;
  const elapsedMs = Date.now() - at;
  return elapsedMs >= 0 && elapsedMs < minSeconds * 1000;
}

/* ---- Shared: keyboard-row detection -------------------------------- */

// Used by BOTH the name layer (3) and the message layer (6). It lived under
// layer 6 until v1.2.0, which meant the name check could not see it — and
// "qwerty" as a submitted name passed every heuristic there was: it contains
// vowels, and its longest consonant run is two. Any row of the keyboard typed
// straight through got in.
//
// Keyboard mash is mostly typed by dragging along a row, so row adjacency is
// the signal that actually separates "asdf" from a real word. A vowel test is
// not enough on its own: "asdf" and "qwer" both contain vowels.
const KEYBOARD_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
const KEY_POS = new Map<string, [number, number]>();
KEYBOARD_ROWS.forEach((row, r) =>
  [...row].forEach((ch, c) => KEY_POS.set(ch, [r, c]))
);

const MIN_KEYBOARD_RUN = 4;

// How many of a token's characters sit inside a run of MIN_KEYBOARD_RUN or
// more consecutive keys along one keyboard row, in a consistent direction.
// Counts coverage rather than the single longest run, so repeated mash
// ("asdfasdf") scores 8 of 8 instead of 4 of 8 and is still caught.
function keyboardRunCoverage(token: string): number {
  const t = token.toLowerCase();
  const n = t.length;
  const covered = new Array<boolean>(n).fill(false);
  let i = 0;
  while (i < n) {
    let j = i;
    let dir = 0;
    while (j + 1 < n) {
      // Indexed reads are widened to `string | undefined` under
      // noUncheckedIndexedAccess, which some client repos enable. Pull them out
      // first so this file typechecks identically everywhere.
      const chA = t[j];
      const chB = t[j + 1];
      if (chA === undefined || chB === undefined) break;
      const a = KEY_POS.get(chA);
      const b = KEY_POS.get(chB);
      if (!a || !b || a[0] !== b[0] || Math.abs(b[1] - a[1]) !== 1) break;
      const d = b[1] - a[1];
      if (dir !== 0 && d !== dir) break;
      dir = d;
      j++;
    }
    if (j - i + 1 >= MIN_KEYBOARD_RUN) {
      for (let k = i; k <= j; k++) covered[k] = true;
    }
    i = Math.max(j, i + 1);
  }
  return covered.filter(Boolean).length;
}

// True when MOST of a token is a keyboard row run. The 0.6 ratio is what keeps
// real words safe: "liberty" and "property" both contain the run "erty", but it
// covers only 4 of 7 and 4 of 8 characters, under the threshold — and Liberty
// Township is a real service area for one of these clients.
function tokenIsKeyboardRun(token: string): boolean {
  if (token.length < MIN_KEYBOARD_RUN) return false;
  const covered = keyboardRunCoverage(token);
  return covered >= MIN_KEYBOARD_RUN && covered / token.length >= 0.6;
}

/* ---- Layer 3: gibberish names -------------------------------------- */

// REWRITTEN IN v1.12.0. Until then any symbol or digit condemned a name, so
// "Mike & Sue Costa", "Costa, Mike", "Pat O’Brien" and "3D Builders" were all
// dropped, and the consonant and keyboard rules dropped Armstrong, Lindstrom,
// Rothschild and Wertz. The customer saw a success screen every time.
//
// THE RULE NOW: punctuation and digits never condemn a name by themselves. They
// only split it into words, and only keyboard mash, a link, an email address,
// or something far too long to be a name is rejected.

const MAX_NAME_CHARS = 100;
const MAX_NAME_WORDS = 12;
const MAX_NAME_WORD_CHARS = 30;

// A link or an email address typed as the name.
const NAME_LINK_RE = /https?:|www\.|\.[a-z]{2,}\/|[^\s@]+@[^\s@]+\.[a-z]{2,}/i;

// Letter groups that are one sound in real surnames. Each counts as a single
// consonant, so "Armstrong" and "Goldschmidt" stay under the limit while
// "xkjdfhg" does not.
const CONSONANT_GROUPS = /tsch|sch|str|ght|spr|tch|th|ch|sh|ck|kn|ph|ng|dt|tz|mc/gi;

// Real surnames that happen to sit on a keyboard row. Exact words only, so
// "qwerty", "wertyu" and "trewq" still trip.
const ROW_SURNAME_RE = /^(?:e?werts?|wertz|werth|trew)$/i;

// Conservative keyboard-mash detection for ONE word of a name. Deliberately
// lenient: a wrong "no" here costs somebody a job.
function wordIsMash(word: string): boolean {
  if (word.length > MAX_NAME_WORD_CHARS) return true;

  // The letter-pattern heuristics only make sense for plain ASCII letters.
  // Accented and non-Latin names are trusted.
  if (!/^[A-Za-z]+$/.test(word)) return false;

  // 5+ consonant sounds in a row (y treated as a vowel that breaks the run), in
  // a word of 6+ letters. Shorter ones are abbreviations and initials: "Bldrs",
  // "Chrls", "CMTRX".
  if (word.length >= 6 && /[bcdfghjklmnpqrstvwxz]{5,}/i.test(word.replace(CONSONANT_GROUPS, "s"))) return true;

  // A straight run along a keyboard row ("asdf", "qwerty").
  return tokenIsKeyboardRun(word) && !ROW_SURNAME_RE.test(word);
}

// Judge a name ONE WORD AT A TIME. This matters: many client forms use a
// single "name" field, and running the consonant-run heuristic across the
// whole string would splice unrelated letters together and flag real people:
// "John Schmidt" collapses to "hnSchm". Hyphens, slashes, commas and "&" split
// words too; an apostrophe of any kind does not ("O’Brien" is one word).
export function looksLikeGibberishName(name: string): boolean {
  const n = name.trim();
  if (!n) return false; // emptiness is handled by required-field validation
  if (n.length > MAX_NAME_CHARS || NAME_LINK_RE.test(n)) return true;
  if (!/\p{L}/u.test(n)) return true; // "123456", "!!!!"
  const words = n
    .replace(/['’‘`´ʼ]/g, "")
    .split(/[^\p{L}\p{M}]+/u)
    .filter(Boolean);
  if (words.length > MAX_NAME_WORDS || words.some(wordIsMash)) return true;
  // Not one vowel in the whole name, and a word of 4+ letters in it → mash
  // ("sdfg", "sdfsdf sdf"). One such word beside a normal one is a person or an
  // abbreviation ("Anna Smrz", "Property Mgmt"); all caps are initials ("HVAC").
  return (
    words.every((w) => /^[A-Za-z]+$/.test(w) && !/[aeiouy]/i.test(w)) &&
    words.some((w) => w.length >= 4 && w !== w.toUpperCase())
  );
}

/* ---- Layer 6: nonsense messages ------------------------------------ */

// Does ONE word token look like keyboard mash? Like the name
// check above, but a word with a digit or symbol is skipped whole. Digits, punctuation and long tokens are all normal in a
// project description ("200A", "NEMA 14-50"), so this judges nothing but
// purely alphabetic ASCII tokens. Accented and non-Latin words are trusted.
//
// The coverage ratio is what keeps real words safe. "liberty" and "property"
// both contain the row run "erty", but it covers only 4 of 7 and 4 of 8
// characters, under the threshold — and Liberty Township is a real service
// area for one of these clients.
function tokenLooksLikeMash(token: string): boolean {
  if (!/^[A-Za-z]+$/.test(token)) return false; // digits, punctuation, non-ASCII
  if (token.length < 4) return false; // too short to judge ("hvac", "ok", "sub")

  if (tokenIsKeyboardRun(token)) return true;

  if (!/[aeiouy]/i.test(token)) return true; // no vowel at all ("hjkl", "zxcvb")
  if (/[bcdfghjklmnpqrstvwxz]{5,}/i.test(token)) return true; // consonant run
  return false;
}

// True only when MOST of the message is keyboard mash. Conservative on
// purpose. One odd word must never sink a real request, because customers
// paste model numbers, brand names and abbreviations that no heuristic should
// be second-guessing. Needs a clear majority of mashed tokens AND at least two
// of them, so "Need a Siemens QN2200 breaker" passes and "asdf hjkl qwer" does
// not.
export function looksLikeNonsense(message: string): boolean {
  const tokens = messageWords(message);
  if (tokens.length < 2) return false;
  const mashed = tokens.filter(tokenLooksLikeMash).length;
  return mashed >= 2 && mashed / tokens.length >= 0.6;
}

/* ---- Layer 7: banned content --------------------------------------- */

// Bare domains as well as full URLs. Spam bodies carry several; a real
// customer occasionally pastes one (a photo link, a product page), which is
// why the threshold below is two and not one.
const URL_RE =
  /\b(?:https?:\/\/|www\.)[^\s]+|\b[a-z0-9-]+\.(?:com|net|org|io|co|biz|info|ru|cn|xyz|top|shop|online|site|us|uk|de|link|click)\b/gi;

// Email addresses have to come out before URLs are counted. Every submission
// carries one by definition, and its domain ("x.com") matches the bare-domain
// pattern above — so without this, a single legitimate pasted link puts a real
// customer at two "URLs" and gets them filtered.
const EMAIL_RE = /[^\s@]+@[^\s@]+\.[^\s@]+/g;

function countUrls(text: string): number {
  const matches = text.replace(EMAIL_RE, " ").match(URL_RE);
  return matches ? matches.length : 0;
}

// Scans EVERY text field, not just the message. Spam that leads with its
// pitch in the name field is common, and a message-only check waves it
// through — which is exactly how the first version of this filter leaked.
function hasBannedContent(fields: string[]): boolean {
  // Curly apostrophes are folded so "won\u2019t" matches a phrase typed "won't".
  const haystack = fields.filter(Boolean).join("\n").replace(/[\u2018\u2019]/g, "'");
  if (!haystack) return false;
  if (BANNED_REGEXES.some((re) => re.test(haystack))) return true;
  if (countUrls(haystack) >= 2) return true;
  return false;
}

/* ---- The guard ------------------------------------------------------ */

export interface LeadFields {
  /** Full name, or leave unset and pass firstName / lastName instead. */
  name?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
  /** The hidden honeypot field's submitted value. Any content means a bot. */
  honeypot?: unknown;
  /** The form's mount timestamp (client Date.now()). Missing = layer skipped. */
  renderedAt?: unknown;
  /** Which page the form was on, for the rejection log. */
  page?: string;
  /** Any other free-text fields to scan: service, projectType, subject... */
  extra?: Record<string, string | undefined>;
}

export interface GuardConfig {
  /**
   * Turn on the empty-message and too-short layers. ONLY set this where the
   * form's message box is genuinely required. Leaving it off on a site with an
   * optional message box is the correct, deliberate choice, not an oversight.
   */
  requireMessage?: boolean;
  /** Override the 3-second floor if a form is unusually short or long. */
  minFillSeconds?: number;
  /**
   * Layer 0 opt-out. A Vercel PREVIEW deployment (VERCEL_ENV === "preview")
   * carries the same Resend key and owner inbox as production, so a form on
   * any pushed branch could mail the owner or buzz his phone. The guard
   * refuses those submissions as "preview-environment" before any I/O.
   * Set this to true -- or the env var LEAD_GUARD_ALLOW_PREVIEW_SENDS=true on
   * the preview target -- only to test a send from a preview on purpose.
   * Production and local development are never affected.
   */
  allowPreviewSends?: boolean;
}

/* ---- Layer 0: preview deployments never send ------------------------ */

// True when this code is running in a Vercel preview deployment and nobody
// has deliberately allowed sends there. Reads the environment at call time
// (not module load) so a test can set and clear it.
export function isPreviewSendBlocked(config: GuardConfig = {}): boolean {
  const env = typeof process !== "undefined" ? process.env : undefined;
  if (!env || env.VERCEL_ENV !== "preview") return false;
  if (config.allowPreviewSends === true) return false;
  return env.LEAD_GUARD_ALLOW_PREVIEW_SENDS !== "true";
}

// Words a person called Seo does not have in their name.
const SEO_SELLER_RE =
  /\b(?:agency|agencies|best|cheap|company|consult\w*|digital|expert\w*|firm|free|google|group|guru|inc|llc|local|ltd|manager|marketing|media|online|pro|pros|rank\w*|service\w*|solution\w*|specialist\w*|team|top|web\w*)\b/i;

/**
 * Judge a submission. Returns the reason it is spam, or null when it is clean.
 * Pure and synchronous — safe to unit test and safe to call before any I/O.
 */
export function inspectLead(
  fields: LeadFields,
  config: GuardConfig = {}
): SpamReason | null {
  const name =
    (fields.name ?? [fields.firstName, fields.lastName].filter(Boolean).join(" "))
      .trim();
  const email = (fields.email ?? "").trim();
  const message = (fields.message ?? "").trim();
  const extras = Object.values(fields.extra ?? {}).map((v) => (v ?? "").trim());

  // 1. HONEYPOT
  if (isPreviewSendBlocked(config)) return "preview-environment";

  if (typeof fields.honeypot === "string" && fields.honeypot.trim()) {
    return "honeypot";
  }

  // 2. TIMING
  if (isTooFast(fields.renderedAt, config.minFillSeconds ?? MIN_FILL_SECONDS)) {
    return "timing";
  }

  // 3. GIBBERISH NAME
  if (name && looksLikeGibberishName(name)) return "gibberish-name";

  // 4 & 5. MESSAGE SUBSTANCE — only where the form actually demands a message.
  if (config.requireMessage) {
    if (messageIsEmpty(message)) return "empty-message";
    if (messageIsTooShort(message)) return "too-short";
  }

  // 6. NONSENSE — judged only when there is a message to judge.
  if (message && looksLikeNonsense(message)) return "nonsense";

  // 7. BANNED CONTENT — across every field the submitter controls.
  // Seo is a Korean surname ("Min Seo", min.seo@...), so in the name and email it
  // counts only when the name also reads like a seller ("SEO Expert", "Best Seo").
  const isSeoSurname = /\b[Ss]eo\b/.test(name) && /\p{L}/u.test(name.replace(/\bseo\b/gi, "")) && !SEO_SELLER_RE.test(name);
  const who = [name, email].map((v) => (isSeoSurname ? v.replace(/\bseo\b/gi, "") : v));
  if (hasBannedContent([...who, message, ...extras])) return "banned-phrase";

  return null;
}

/* ---- Quarantine ----------------------------------------------------- */

// Rejections that get mailed to the quarantine mailbox: the ones where a real
// person could plausibly be caught. v1.11.0 adds the honeypot: a browser can
// autofill a hidden field (2026-12-02, a real order was dropped because the
// field was named "company"), so a hit is not proof of a bot. Name the field
// `ff_hp` with the label "Leave this blank", never company, website, address or
// any other name autofill knows. v1.12.0 adds timing: a browser that fills the
// whole form in one tap can beat the clock.
const QUARANTINED_REASONS = new Set<SpamReason>([
  "timing",
  "honeypot",
  "gibberish-name",
  "empty-message",
  "too-short",
  "nonsense",
  "banned-phrase",
]);

function quarantineSender(): string | undefined {
  return (
    process.env.SPAM_QUARANTINE_FROM ||
    process.env.QUOTE_FROM_EMAIL ||
    process.env.CONTACT_FROM_EMAIL ||
    process.env.RESEND_FROM ||
    process.env.EMAIL_FROM ||
    undefined
  );
}

// A random id that ties a log line to its quarantine copy without any personal data.
function newRef(): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  return c?.randomUUID ? c.randomUUID().slice(0, 8) : Math.random().toString(36).slice(2, 10);
}

// What the runtime log may say about a rejected submission: shape, never content.
function logSummary(fields: LeadFields): Record<string, unknown> {
  const filled = (v: unknown) => typeof v === "string" && v.trim().length > 0;
  return {
    page: fields.page || "(unknown)",
    name: filled(fields.name) || filled(fields.firstName) || filled(fields.lastName),
    email: filled(fields.email),
    phone: filled(fields.phone),
    messageLength: typeof fields.message === "string" ? fields.message.length : 0,
  };
}

// Mails a copy of a filtered submission so it outlives the runtime logs.
// Strictly best effort: every failure is logged and swallowed, because a
// problem here must never change what the caller sees or block the response.
// Unset SPAM_QUARANTINE_EMAIL and this is a no-op.
async function quarantine(
  reason: SpamReason,
  details: Record<string, unknown>
): Promise<void> {
  const to = process.env.SPAM_QUARANTINE_EMAIL;
  const from = quarantineSender();
  const key = process.env.RESEND_API_KEY;
  if (!to || !from || !key) return;
  if (!QUARANTINED_REASONS.has(reason)) return;

  const lines = [
    "This submission was caught by the lead form spam filter and was NOT",
    "delivered as a lead. It is copied here so a real lead caught by mistake",
    "can still be recovered. Genuine spam needs no action.",
    "",
    "Filter: " + reason,
    "Guard:  v" + LEAD_GUARD_VERSION,
    "",
    ...Object.entries(details).map(([k, v]) => k + ": " + String(v)),
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: `[Filtered: ${reason}] lead form submission`,
        text: lines.join("\n"),
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(
        "leadGuard: quarantine copy rejected by Resend " + res.status + ": " + detail
      );
    }
  } catch (err) {
    console.error("leadGuard: quarantine copy failed:", err);
  }
}

/**
 * Judge, log and quarantine — returning the REASON rather than a Response.
 * Use this from a Server Action or anywhere else that does not hand back a
 * Response; route handlers want screenLead() below instead.
 *
 * Answer a caught submission with whatever your normal success looks like. The
 * caller decides what that is here, but the rule is the same everywhere: a bot
 * must see a success so it stops retrying, and the success must not carry a
 * marker the client reads to fire a conversion.
 */
export async function inspectAndLogLead(
  fields: LeadFields,
  config: GuardConfig = {}
): Promise<SpamReason | null> {
  const reason = inspectLead(fields, config);
  if (!reason) return null;

  const details = {
    name:
      fields.name ||
      [fields.firstName, fields.lastName].filter(Boolean).join(" ") ||
      "(none)",
    email: fields.email || "(none)",
    phone: fields.phone || "(not provided)",
    message: fields.message || "(none)",
    page: fields.page || "(unknown)",
    ...(fields.extra ?? {}),
  };

  // v1.8.0: the runtime log carries NO submission content (names, emails, phones and messages
  // sat in Vercel's logs before). It names the filter, the page, which fields were filled and a
  // random reference; the full submission goes only to the quarantine mailbox, under the same ref.
  const ref = newRef();
  console.warn(
    `leadGuard: REJECTED (${reason}) — no email sent. ref=${ref}`,
    JSON.stringify(logSummary(fields))
  );
  await quarantine(reason, { ref, ...details });
  return reason;
}

/**
 * The one call a route handler makes. Returns null when the submission is clean
 * and the route should carry on; otherwise logs it, mails a quarantine copy,
 * and returns the Response to send back immediately.
 *
 * `successBody` MUST mirror what the route returns on a genuine success, so a
 * rare false positive sees the same confirmation screen a real lead does. Do
 * NOT include a marker the client reads to fire a conversion event: spam must
 * never be counted as a lead in GA4.
 */
export async function screenLead(
  fields: LeadFields,
  config: GuardConfig = {},
  successBody: Record<string, unknown> = { ok: true }
): Promise<Response | null> {
  const reason = await inspectAndLogLead(fields, config);
  if (!reason) return null;
  return Response.json(successBody, { status: 200 });
}
