# 🤖 Robô buscador de clientes (Reddit)

Procura no Reddit, a cada 2 horas, pessoas que falam espanhol e que **precisam de um site**,
têm **problemas no site** ou querem **renovar o site**. Os nichos com prioridade são
hamburgueria, pizzaria e restaurante, e os clientes da **Espanha (💶 euro)** aparecem primeiro.

Para cada cliente, o robô escreve uma **mensagem personalizada em espanhol** com o link
de portfólio certo e avisa por **e-mail**: ele cria uma *issue* no GitHub e o GitHub te notifica.

**O robô não envia mensagens.** Você copia a mensagem pronta e envia pelo Reddit
(regra do Reddit contra spam).

- Configuração (subreddits, palavras, links): `config.mjs`
- Textos das mensagens: `messages.mjs`
- Agendamento: `.github/workflows/reddit-bot.yml`
- Opcional: secrets `REDDIT_CLIENT_ID` / `REDDIT_CLIENT_SECRET` se o Reddit bloquear o acesso sem chave.
