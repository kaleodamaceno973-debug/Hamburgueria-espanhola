// Configuração do robô buscador de clientes no Reddit.
// Edite à vontade: subreddits, palavras-chave e seus links de portfólio.

// Subreddits de países que falam espanhol + empreendedorismo/freelance.
export const SUBREDDITS = [
  // 🇪🇸 Espanha (clientes que pagam em euro)
  "spain", "es", "askspain", "Madrid", "Barcelona", "valencia", "Sevilla",
  "malaga", "Bilbao", "Zaragoza", "Granada", "Alicante", "canarias", "Asturias",
  "autonomos", "SpainFIRE",
  // 🌎 Empreendedorismo e negócios em espanhol
  "emprendedores", "Emprendedores_es", "PequenosNegocios", "negocios",
  "marketingdigital", "Emprendimiento", "pymes",
  // 🌎 América Latina
  "mexico", "MexicoFinanciero", "argentina", "chile", "PERU", "Colombia",
  "uruguay", "venezuela", "ecuador", "bolivia", "Paraguay", "costa_rica",
  "PuertoRico", "Guatemala", "Panama", "dominicanrepublic",
  // 💼 Freelance / ofertas de trabalho em espanhol
  "trabajosonline", "freelance_es", "DesarrolloWeb", "programacion",
];

// Buscas feitas no Reddit inteiro (todas em espanhol).
export const SEARCH_QUERIES = [
  '"necesito una página web"',
  '"necesito una web"',
  '"necesito una pagina web"',
  '"busco desarrollador web"',
  '"busco diseñador web"',
  '"busco programador" web',
  '"quién me hace una web"',
  '"quien me puede hacer una web"',
  '"crear una página web" negocio',
  '"hacer una web" restaurante',
  '"página web" restaurante',
  '"página web" hamburguesería',
  '"página web" pizzería',
  '"mi web" lenta',
  '"mi página web" no funciona',
  '"rediseño" web',
  '"presupuesto" "página web"',
  '"cuánto cuesta una página web"',
  '"recomendáis" "página web"',
  '"carta digital" restaurante',
  '"pedidos online" restaurante',
];

// Frases que mostram que a pessoa PRECISA de um site (ou tem problema no site).
export const INTENT = {
  sem_site: [
    "necesito una web", "necesito una página", "necesito una pagina", "necesito pagina",
    "busco desarrollador", "busco diseñador", "busco disenador", "busco programador",
    "busco a alguien", "quién me hace", "quien me hace", "quién me puede hacer",
    "quien me puede hacer", "crear una web", "crear una página", "crear una pagina",
    "hacer una web", "hacer una página", "hacer una pagina", "montar una web",
    "no tengo web", "no tengo página", "no tengo pagina", "sin página web",
    "sin web", "cuánto cuesta una web", "cuanto cuesta una web",
    "cuánto cuesta una página", "cuanto cuesta una pagina", "presupuesto web",
    "presupuesto para una web", "presupuesto página", "recomendáis", "recomiendan",
    "alguien que haga webs", "contratar a alguien", "pedidos online", "carta digital",
    "menú digital", "menu digital", "tienda online",
  ],
  site_quebrado: [
    "mi web no funciona", "mi página no funciona", "mi pagina no funciona",
    "web caída", "web caida", "no carga", "va lenta", "muy lenta", "web lenta",
    "error en mi web", "se ve mal en el móvil", "se ve mal en el movil",
    "no funciona en el móvil", "no funciona en el movil", "me hackearon",
    "wordpress roto", "en el celular", "no carga bien", "está caída", "esta caida", "problema con mi web", "problemas con mi web",
    "problema con mi página", "problemas con mi página",
  ],
  site_antigo: [
    "web antigua", "página antigua", "pagina antigua", "web vieja", "página vieja",
    "pagina vieja", "rediseño", "rediseno", "renovar la web", "renovar mi web",
    "actualizar mi web", "modernizar", "web anticuada", "diseño anticuado",
  ],
};

// Palavras que indicam que a pessoa É um programador oferecendo serviço
// (não é cliente) — esses posts são ignorados.
export const EXCLUDE = [
  "ofrezco mis servicios", "ofrezco servicios", "soy desarrollador", "soy programador",
  "soy diseñador web", "hago páginas web", "hago paginas web", "hago webs",
  "[for hire]", "[para contratar]", "mi portafolio", "mi portfolio",
  "aprender programación", "aprender a programar", "curso de", "bootcamp",
];

// Nichos (prioridade: hamburgueria, pizzaria, restaurante).
export const NICHES = {
  burger: ["hamburguesería", "hamburgueseria", "hamburguesa", "burger", "smash"],
  pizza: ["pizzería", "pizzeria", "pizza"],
  sorvete: ["heladería", "heladeria", "helado", "gelato"],
  restaurante: [
    "restaurante", "bar ", "cafetería", "cafeteria", "comida", "food truck",
    "taquería", "taqueria", "tapas", "cocina", "delivery", "a domicilio",
    "hostelería", "hosteleria", "local de comida", "kebab", "sushi", "panadería",
  ],
};

// Sinais de que o cliente é da ESPANHA (paga em euro 💶).
export const SPAIN_SUBS = [
  "spain", "es", "askspain", "madrid", "barcelona", "valencia", "sevilla", "malaga",
  "bilbao", "zaragoza", "granada", "alicante", "canarias", "asturias", "autonomos",
  "spainfire",
];
export const SPAIN_WORDS = [
  "españa", "espana", "madrid", "barcelona", "valencia", "sevilla", "málaga", "malaga",
  "bilbao", "zaragoza", "murcia", "alicante", "granada", "córdoba", "valladolid",
  "vigo", "gijón", "palma", "mallorca", "tenerife", "canarias", "galicia",
  "andalucía", "andalucia", "cataluña", "catalunya", "euros", "€", "autónomo",
  "autonomo", "vosotros", "os recomiendo", "recomendáis", "sabéis", "tenéis",
];

// Seus 7 sites de portfólio, por nicho.
export const PORTFOLIO = {
  burger: [
    "https://burger-brasa-es.vercel.app/",
    "https://fastbite-demo-es.vercel.app/",
    "https://foodie-khan.vercel.app/",
  ],
  pizza: ["https://pizzeria-munchen.vercel.app/"],
  sorvete: ["https://kaleu-sorveteria.vercel.app/"],
  restaurante: [
    "https://flavor-restaurant-seven.vercel.app/",
    "https://foodie-express-red.vercel.app/",
    "https://foodie-khan.vercel.app/",
  ],
  geral: [
    "https://flavor-restaurant-seven.vercel.app/",
    "https://burger-brasa-es.vercel.app/",
    "https://pizzeria-munchen.vercel.app/",
    "https://foodie-express-red.vercel.app/",
  ],
};

export const MY_NAME = "Kaleu";

// Só posts dos últimos N dias.
export const MAX_AGE_DAYS = 14;
