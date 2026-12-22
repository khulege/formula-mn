// Live tender search for formula.mn/tender
// Reads the public tender list from tender.gov.mn (the same data its own
// invitation page shows) and returns a trimmed JSON list.
// Endpoint: /api/tenders?search=&year=&minBudget=&maxBudget=&page=

const SOURCE = "https://www.tender.gov.mn/mn/invitation";

function intParam(v, min, max, fallback) {
  const n = Number.parseInt(v ?? "", 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

// Pull the {"data":[...],"count":N} object out of the page's RSC payload.
export function extractList(text) {
  const start = text.indexOf('{"data":[');
  if (start < 0) return null;
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let i = start; i < text.length; i++) {
    const c = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') inStr = true;
    else if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return null;
  return JSON.parse(text.slice(start, end + 1));
}

const pick = (r) => ({
  id: r.invitationId,
  number: r.invitationNumber,
  name: r.tenderName,
  buyer: r.uusgesenEntityName || r.budgetEntityName,
  budget: r.totalBudget ?? null,
  type: r.tenderTypeName,
  method: r.ruleName,
  fund: r.fundName,
  published: r.publishDate,
  deadline: r.receiveDate,
  opens: r.openDate,
  status: r.docStatusName,
  statusColor: r.docStatusColor,
  receiving: r.isReceiving === 1,
  electronic: r.isElectronic === 1,
});

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const thisYear = new Date().getFullYear();
  const params = new URLSearchParams();
  params.set("years", String(intParam(q.get("year"), 2011, thisYear + 1, thisYear)));
  const search = (q.get("search") || "").trim().slice(0, 100);
  if (search) params.set("search", search);
  params.set("minBudget", String(intParam(q.get("minBudget"), 0, 5e12, 0)));
  params.set("maxBudget", String(intParam(q.get("maxBudget"), 0, 5e12, 5e12)));
  const page = intParam(q.get("page"), 1, 5000, 1);
  if (page > 1) params.set("page", String(page));

  try {
    const res = await fetch(`${SOURCE}?${params}`, {
      headers: {
        RSC: "1",
        Accept: "text/x-component",
        "User-Agent": "Mozilla/5.0 (compatible; formula.mn tender viewer; +https://formula.mn)",
      },
    });
    if (!res.ok) throw new Error(`tender.gov.mn responded ${res.status}`);
    const list = extractList(await res.text());
    if (!list || !Array.isArray(list.data)) throw new Error("Tender list not found in response");
    return Response.json(
      { count: list.count ?? 0, page, perPage: 20, rows: list.data.map(pick), fetchedAt: new Date().toISOString() },
      { headers: {
          "Cache-Control": "public, max-age=300",
          "Netlify-CDN-Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        } }
    );
  } catch (err) {
    return Response.json({ error: String(err.message || err) }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
};

export const config = { path: "/api/tenders" };
