// Robô que procura no Reddit pessoas (que falam espanhol) precisando de um site.
// Uso: node reddit-bot/bot.mjs
//   SEEN_FILE   arquivo JSON com posts já avisados (padrão: reddit-bot/.state/seen.json)
//   OUT_DIR     pasta onde salva o relatório (padrão: reddit-bot/out)
//   REDDIT_CLIENT_ID / REDDIT_CLIENT_SECRET (opcional) usa a API oficial do Reddit
//   MOCK_FILE   (só para testes) lê posts de um JSON em vez do Reddit
import fs from "node:fs";
import path from "node:path";
import {
  SUBREDDITS, SEARCH_QUERIES, INTENT, EXCLUDE, NICHES,
  SPAIN_SUBS, SPAIN_WORDS, MAX_AGE_DAYS,
} from "./config.mjs";
import { buildMessage } from "./messages.mjs";

const DIR = path.dirname(new URL(import.meta.url).pathname);
const SEEN_FILE = process.env.SEEN_FILE || path.join(DIR, ".state", "seen.json");
const OUT_DIR = process.env.OUT_DIR || path.join(DIR, "out");
const UA = "web:lead-finder-es:v1.0 (personal use)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- Acesso ao Reddit ----------
let token = null;
async function getToken() {
  const { REDDIT_CLIENT_ID: id, REDDIT_CLIENT_SECRET: secret } = process.env;
  if (!id || !secret) return null;
  const res = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: "Basic " + Buffer.from(`${id}:${secret}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": UA,
    },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) { console.log(`⚠️ Login na API do Reddit falhou (${res.status}).`); return null; }
  return (await res.json()).access_token;
}

const stats = { ok: 0, fail: 0, codes: {} };
let mode = null; // { kind: "json" | "rss", base }

// Converte um feed RSS/Atom do Reddit em posts no mesmo formato da API.
const decode = (s) => (s || "")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
export function parseRss(xml) {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const tag = (t) => (e.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || "";
    const link = (e.match(/<link href="([^"]+)"/) || [])[1] || "";
    const html = decode(tag("content"));
    const body = decode(html.replace(/<[^>]+>/g, " ")).replace(/submitted by.*$/s, "");
    const permalink = link.replace(/^https?:\/\/[^/]+/, "");
    return {
      id: decode(tag("id")).replace(/^t3_/, ""),
      title: decode(tag("title")),
      selftext: body,
      subreddit: (permalink.match(/^\/r\/([^/]+)/) || [])[1] || "",
      author: decode(tag("name")).replace(/^\/u\//, ""),
      permalink,
      created_utc: Date.parse(tag("updated") || tag("published")) / 1000,
    };
  }).filter((p) => p.id.length > 0 && p.permalink.includes("/comments/"));
}

function buildUrl(p) {
  if (mode.kind === "rss") {
    const [pathPart, qs] = p.split("?");
    return `${mode.base}${pathPart.replace(/\.json$/, "/.rss")}${qs ? "?" + qs : ""}`;
  }
  return `${mode.base}${p}${p.includes("?") ? "&" : "?"}raw_json=1`;
}

async function fetchOnce(url) {
  return fetch(url, {
    headers: {
      "User-Agent": UA,
      Accept: mode?.kind === "rss" ? "application/atom+xml,application/xml" : "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

async function redditGet(p) {
  const url = buildUrl(p);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetchOnce(url);
      if (res.status === 429) { await sleep(20000); continue; }
      if (!res.ok) { stats.fail++; stats.codes[res.status] = (stats.codes[res.status] || 0) + 1; return []; }
      stats.ok++;
      if (mode.kind === "rss") return parseRss(await res.text());
      const json = await res.json();
      return (json?.data?.children || []).map((c) => c.data);
    } catch (e) {
      if (attempt === 2) { stats.fail++; stats.codes.network = (stats.codes.network || 0) + 1; return []; }
      await sleep(3000);
    }
  }
  return [];
}

// Testa vários jeitos de acessar o Reddit e usa o primeiro que funcionar.
async function chooseMode() {
  if (token) return { kind: "json", base: "https://oauth.reddit.com" };
  const options = [
    { kind: "json", base: "https://www.reddit.com" },
    { kind: "json", base: "https://old.reddit.com" },
    { kind: "json", base: "https://api.reddit.com" },
    { kind: "rss", base: "https://www.reddit.com" },
    { kind: "rss", base: "https://old.reddit.com" },
  ];
  for (const o of options) {
    mode = o;
    try {
      const res = await fetchOnce(buildUrl("/r/spain/new.json?limit=5"));
      console.log(`   teste ${o.kind} ${o.base}: ${res.status}`);
      if (res.ok) return o;
    } catch (e) { console.log(`   teste ${o.kind} ${o.base}: erro ${e.message}`); }
    await sleep(2000);
  }
  return null;
}

async function collectPosts() {
  if (process.env.MOCK_FILE) return JSON.parse(fs.readFileSync(process.env.MOCK_FILE, "utf8"));
  token = await getToken();
  mode = await chooseMode();
  if (!mode) { console.log("🚫 Nenhum acesso ao Reddit funcionou."); return []; }
  console.log(`✅ Usando ${mode.kind.toUpperCase()} em ${mode.base}${token ? " (API oficial)" : ""}`);
  const delay = token ? 700 : 6500; // respeita o limite do Reddit
  const all = [];
  for (const sub of SUBREDDITS) {
    all.push(...(await redditGet(`/r/${sub}/new.json?limit=100`)));
    await sleep(delay);
  }
  for (const q of SEARCH_QUERIES) {
    all.push(...(await redditGet(`/search.json?q=${encodeURIComponent(q)}&sort=new&t=week&limit=100`)));
    await sleep(delay);
  }
  return all;
}

// ---------- Análise de cada post ----------
const norm = (s) => ` ${(s || "").toLowerCase().replace(/\s+/g, " ")} `;
const hits = (text, words) => words.filter((w) => text.includes(w.toLowerCase()));

// Detecta se o texto está em espanhol (e não em português/inglês).
function isSpanish(text) {
  const es = [" el ", " los ", " una ", " para ", " que ", " necesito ", " busco ", " página ", " pero ", " tengo ", " mi ", " está ", " cómo ", " gracias "];
  const pt = [" não ", " você ", " preciso ", " obrigado ", " então ", " uma página ", " meu ", " está muito "];
  const en = [" the ", " and ", " website ", " need ", " my ", " with "];
  const c = (l) => l.filter((w) => text.includes(w)).length;
  return c(es) >= 3 && c(es) > c(pt) + 1 && c(es) > c(en);
}

export function analyze(p) {
  const text = norm(`${p.title} ${p.selftext}`);
  if (!isSpanish(text)) return null;
  if (hits(text, EXCLUDE).length) return null;

  const quebrado = hits(text, INTENT.site_quebrado);
  const antigo = hits(text, INTENT.site_antigo);
  const semSite = hits(text, INTENT.sem_site);
  const mentionsWeb = /\b(web|página|pagina|sitio|wordpress|tienda online|carta digital|men[uú] digital)\b/.test(text);
  if (!mentionsWeb || !(quebrado.length || antigo.length || semSite.length)) return null;

  const situation = quebrado.length ? "site_quebrado" : antigo.length ? "site_antigo" : "sem_site";
  let niche = "geral";
  for (const [k, words] of Object.entries(NICHES)) if (hits(text, words).length) { niche = k; break; }

  const sub = (p.subreddit || "").toLowerCase();
  const spain = SPAIN_SUBS.includes(sub) || hits(text, SPAIN_WORDS).length > 0;

  let score = semSite.length + quebrado.length * 2 + antigo.length;
  if (niche !== "geral") score += 5;
  if (spain) score += 4;

  return {
    id: p.id || p.name,
    title: p.title,
    url: `https://www.reddit.com${p.permalink}`,
    subreddit: p.subreddit,
    author: p.author,
    created: p.created_utc,
    snippet: (p.selftext || "").replace(/\s+/g, " ").slice(0, 280),
    situation, niche, spain, score,
    message: buildMessage({ id: p.id || p.name, niche, situation }),
  };
}

// ---------- Relatório ----------
const SIT_PT = { sem_site: "🆕 Precisa de um site", site_quebrado: "🛠️ Site com problemas", site_antigo: "🎨 Site antigo / quer renovar" };
const NICHE_PT = { burger: "🍔 Hamburgueria", pizza: "🍕 Pizzaria", sorvete: "🍦 Sorveteria", restaurante: "🍽️ Restaurante/comida", geral: "💼 Outro negócio" };

function report(leads) {
  const lines = [
    `Encontrei **${leads.length}** cliente(s) novo(s)! Os da Espanha (💶 euro) estão primeiro.`,
    "",
    "**Como usar:** abra o link do post → copie a mensagem → responda ao post ou mande mensagem privada para a pessoa. 🙂",
    "",
  ];
  leads.forEach((l, i) => {
    lines.push(
      `---`,
      `### ${i + 1}. ${l.spain ? "🇪🇸💶 ESPANHA — " : "🌎 "}${l.title.replace(/[\r\n]+/g, " ")}`,
      `${NICHE_PT[l.niche]} · ${SIT_PT[l.situation]} · r/${l.subreddit} · u/${l.author} · ${new Date(l.created * 1000).toLocaleDateString("pt-BR")}`,
      ``,
      `🔗 **Post:** ${l.url}`,
      ``,
      l.snippet ? `> ${l.snippet}${l.snippet.length >= 280 ? "…" : ""}\n` : "",
      `✍️ **Mensagem pronta (copie e cole):**`,
      "```",
      l.message,
      "```",
    );
  });
  return lines.join("\n");
}

// ---------- Execução ----------
async function main() {
  const seen = new Set(fs.existsSync(SEEN_FILE) ? JSON.parse(fs.readFileSync(SEEN_FILE, "utf8")) : []);
  const posts = await collectPosts();
  const minTime = Date.now() / 1000 - MAX_AGE_DAYS * 86400;

  const unique = new Map();
  for (const p of posts) if (p?.id && !unique.has(p.id)) unique.set(p.id, p);

  const leads = [];
  for (const p of unique.values()) {
    if (seen.has(p.id) || (p.created_utc && p.created_utc < minTime)) continue;
    const lead = analyze(p);
    if (lead) leads.push(lead);
  }
  leads.sort((a, b) => b.spain - a.spain || b.score - a.score || b.created - a.created);
  // No máximo 40 por e-mail; o resto aparece na próxima rodada.
  leads.splice(40);

  console.log(`📥 Posts lidos: ${unique.size} · Requisições ok: ${stats.ok} · falhas: ${stats.fail} ${JSON.stringify(stats.codes)}`);
  console.log(`🎯 Clientes novos: ${leads.length}`);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, "count.txt"), String(leads.length));
  fs.writeFileSync(path.join(OUT_DIR, "blocked.txt"), stats.ok === 0 && !process.env.MOCK_FILE ? "1" : "0");
  fs.writeFileSync(path.join(OUT_DIR, "report.md"), report(leads));
  fs.writeFileSync(path.join(OUT_DIR, "leads.json"), JSON.stringify(leads, null, 2));

  for (const l of leads) seen.add(l.id);
  fs.mkdirSync(path.dirname(SEEN_FILE), { recursive: true });
  fs.writeFileSync(SEEN_FILE, JSON.stringify([...seen].slice(-5000)));
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(DIR, "bot.mjs")) {
  main().catch((e) => { console.error(e); process.exit(1); });
}
