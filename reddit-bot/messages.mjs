// Gera uma mensagem personalizada (em espanhol) para cada cliente.
// A escolha das partes depende do ID do post, então cada cliente recebe
// uma combinação diferente — mas sempre a mesma para o mesmo post.
import { PORTFOLIO, MY_NAME } from "./config.mjs";

function seeded(seedStr) {
  let h = 2166136261;
  for (const c of seedStr) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const NICHE_NAME = {
  burger: ["hamburguesería", "negocio de hamburguesas"],
  pizza: ["pizzería", "negocio de pizzas"],
  sorvete: ["heladería", "negocio de helados"],
  restaurante: ["restaurante", "negocio de comida", "local"],
  geral: ["negocio", "proyecto"],
};

const OPENINGS = [
  "¡Hola! Vi tu post",
  "¡Buenas! Acabo de leer tu post",
  "Hola, he visto tu publicación",
  "¡Hola! Leí lo que comentas",
  "Buenas, vi tu mensaje",
  "¡Hola! Me encontré con tu post",
];

const SITUATION = {
  sem_site: [
    (n) => `y veo que buscas una web para tu ${n}.`,
    (n) => `y entiendo que quieres tener una página web para tu ${n}.`,
    (n) => `sobre la web para tu ${n}.`,
  ],
  site_quebrado: [
    (n) => `y veo que estás teniendo problemas con la web de tu ${n}.`,
    (n) => `sobre los problemas con la web de tu ${n}.`,
    (n) => `y entiendo que la web de tu ${n} no está funcionando como debería.`,
  ],
  site_antigo: [
    (n) => `y veo que quieres renovar la web de tu ${n}.`,
    (n) => `sobre modernizar la web de tu ${n}.`,
    (n) => `y entiendo que la web de tu ${n} se ha quedado un poco anticuada.`,
  ],
};

const VALUE = {
  sem_site: [
    "Hoy casi todos los clientes buscan en Google o en el móvil antes de elegir dónde comer, y una web propia ayuda mucho a ganar su confianza (y a recibir pedidos).",
    "Una web propia, rápida y bonita hace que te encuentren más fácil y transmite mucha confianza frente a la competencia.",
    "Tener tu propia web te da presencia en Google, te permite mostrar la carta y recibir pedidos sin depender solo de las apps.",
  ],
  site_quebrado: [
    "Una web lenta o que falla en el móvil hace que muchos clientes se vayan antes de pedir, así que vale la pena arreglarlo cuanto antes.",
    "La mayoría de visitas llegan desde el móvil, así que si la web va mal se pierden clientes sin darte cuenta.",
    "Puedo dejarla rápida, estable y funcionando perfecto en el móvil.",
  ],
  site_antigo: [
    "Un diseño moderno transmite mucha más confianza y hace que la gente se anime a pedir o reservar.",
    "Con un diseño actual, rápido y pensado para el móvil, la diferencia se nota mucho en los clientes.",
    "Una web renovada te ayuda a destacar frente a la competencia y a que la gente se quede más tiempo mirando.",
  ],
};

const ABOUT = [
  `Me llamo ${MY_NAME} y me dedico justo a esto: webs modernas y rápidas para negocios`,
  `Soy ${MY_NAME}, diseño y desarrollo páginas web profesionales para negocios`,
  `Me llamo ${MY_NAME} y hago webs a medida para negocios`,
];

const LINK_INTRO = [
  (l) => `Te dejo un ejemplo de un trabajo mío para que veas el estilo: ${l}`,
  (l) => `Aquí puedes ver un ejemplo de lo que hago: ${l}`,
  (l) => `Mira este ejemplo que hice, por si te sirve de idea: ${l}`,
  (l) => `Un ejemplo de mi trabajo: ${l}`,
];

const LINK_INTRO_2 = [
  (a, b) => `Te dejo un par de ejemplos de mi trabajo: ${a} y ${b}`,
  (a, b) => `Aquí tienes dos ejemplos de lo que hago: ${a} — ${b}`,
];

const CLOSINGS = [
  "¿Te gustaría que te enseñe cómo podría quedar la tuya?",
  "¿Te parece si lo hablamos?",
  "Si quieres, te cuento sin compromiso cómo lo haría para ti. 🙂",
  "¿Qué te parece? Encantado de ayudarte.",
  "Si te interesa, me dices y te preparo una idea sin compromiso.",
  "¿Hablamos y te cuento más?",
];

const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length)];

export function buildMessage({ id, niche, situation }) {
  const rnd = seeded(id);
  const n = pick(rnd, NICHE_NAME[niche] || NICHE_NAME.geral);
  const sit = SITUATION[situation] ? situation : "sem_site";
  const forNiche = niche === "geral" ? "" : ` de ${niche === "restaurante" ? "hostelería" : "comida"}`;

  const links = [...(PORTFOLIO[niche] || PORTFOLIO.geral)];
  const l1 = links.splice(Math.floor(rnd() * links.length), 1)[0];
  const linkLine =
    links.length && rnd() < 0.4
      ? pick(rnd, LINK_INTRO_2)(l1, links[Math.floor(rnd() * links.length)])
      : pick(rnd, LINK_INTRO)(l1);

  return [
    `${pick(rnd, OPENINGS)} ${pick(rnd, SITUATION[sit])(n)}`,
    pick(rnd, VALUE[sit]),
    `${pick(rnd, ABOUT)}${forNiche}.`,
    linkLine,
    pick(rnd, CLOSINGS),
  ].join(" ");
}
