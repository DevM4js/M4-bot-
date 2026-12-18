// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $boatarde: saudacao de boa tarde com frase do dia.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const FRASES = [
  'Que a sua tarde seja leve, produtiva e cheia de boas notícias! 🌤️',
  'Pausa pro café, respira fundo e bora terminar o dia com tudo! ☕',
  'A tarde é o empurrão final: você consegue! 💪',
  'Que não falte energia nem motivo pra sorrir nessa tarde! 😄',
  'Sol lá fora, foco aqui dentro. Boa tarde! ☀️',
  'Metade do dia já foi, a melhor parte pode ser agora! ✨',
];
module.exports = { name: 'boatarde', aliases: ['boatardee'], description: 'Saudacao de boa tarde',
 async run(sock, msg) {
  const nome = msg.pushName ? ', ' + msg.pushName : '';
  await responder(sock, msg.key.remoteJid, msg, `🌤️ *BOA TARDE${nome.toUpperCase()}!*\n━━━━━━━━━━━━━━━\n${vida.sorteia(FRASES)}`);
 } };
