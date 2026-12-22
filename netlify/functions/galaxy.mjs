// Saves children's progress for formula.mn/formula-galaxy so it follows them
// to any device. No accounts: whoever has the secret code can open the progress.
// Endpoint: POST /api/galaxy  {action:"create"|"load"|"sync"|"delete", code, data}
// The code travels in the request body, never in the address.
import { randomInt } from "node:crypto";
import { getStore } from "@netlify/blobs";
import Sync from "../../formula-galaxy/sync-merge.js";

const ANIMALS = ["FOX", "BEAR", "LION", "WOLF", "HORSE", "PANDA", "TIGER", "EAGLE", "CAMEL", "KOALA", "ZEBRA", "WHALE"];
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ"; // no I, L, O: easy to misread
const MAX_BYTES = 300_000;

const reply = (status, body) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const newCode = () =>
  `${ANIMALS[randomInt(ANIMALS.length)]}-${String(randomInt(10000)).padStart(4, "0")}-` +
  Array.from({ length: 3 }, () => LETTERS[randomInt(LETTERS.length)]).join("");

export default async (req) => {
  if (req.method !== "POST") return reply(405, { error: "method" });
  // Browsers on other websites can't use this endpoint
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(req.url).host) return reply(403, { error: "origin" });

  let body;
  try {
    const text = await req.text();
    if (text.length > MAX_BYTES) return reply(413, { error: "size" });
    body = JSON.parse(text);
  } catch {
    return reply(400, { error: "json" });
  }

  // Previews and tests get their own storage, so they never touch real children's progress
  const live = globalThis.Netlify?.context?.deploy?.context === "production";
  const store = getStore({ name: live ? "galaxy-progress" : "galaxy-progress-test", consistency: "strong" });

  try {
    if (body?.action === "create") {
      const data = Sync.clean(body.data);
      if (!data.name) return reply(400, { error: "name" });
      for (let i = 0; i < 5; i++) {
        const code = newCode();
        const { modified } = await store.setJSON(code, { ...data, saved: Date.now() }, { onlyIfNew: true });
        if (modified) return reply(200, { code, data });
      }
      return reply(503, { error: "busy" });
    }

    const code = Sync.code(body?.code);
    if (!code) return reply(400, { error: "code" });

    if (body.action === "load") {
      const saved = await store.get(code, { type: "json" });
      return saved ? reply(200, { code, data: Sync.clean(saved) }) : reply(404, { error: "notfound" });
    }
    if (body.action === "delete") {
      await store.delete(code);
      return reply(200, { ok: true });
    }
    if (body.action === "sync") {
      // Retry if another device saved in the same moment, so neither one's progress is lost
      for (let i = 0; i < 5; i++) {
        const cur = await store.getWithMetadata(code, { type: "json" });
        if (!cur) return reply(404, { error: "notfound" });
        const data = Sync.merge(cur.data, body.data);
        const { modified } = await store.setJSON(code, { ...data, saved: Date.now() }, { onlyIfMatch: cur.etag });
        if (modified) return reply(200, { code, data });
      }
      return reply(503, { error: "busy" });
    }
    return reply(400, { error: "action" });
  } catch (err) {
    console.error("galaxy", err);
    return reply(500, { error: "server" });
  }
};

export const config = {
  path: "/api/galaxy",
  // Slows down anyone trying to guess codes
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
