// Análise de posts (usado pelo robô e pelo painel do celular). Sem dependências do Node.
import { INTENT, EXCLUDE, NICHES, SPAIN_SUBS, SPAIN_WORDS } from "./config.mjs";
import { buildMessage } from "./messages.mjs";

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

export const SIT_PT = { sem_site: "🆕 Precisa de um site", site_quebrado: "🛠️ Site com problemas", site_antigo: "🎨 Site antigo / quer renovar" };
export const NICHE_PT = { burger: "🍔 Hamburgueria", pizza: "🍕 Pizzaria", sorvete: "🍦 Sorveteria", restaurante: "🍽️ Restaurante/comida", geral: "💼 Outro negócio" };

