// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $jantar: ideia de jantar pra hoje.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const ITENS = [
  ['Macarrão alho e óleo com frango grelhado', 'Rápido, barato e todo mundo gosta. Capricha no queijo ralado! 🧀'],
  ['Arroz, feijão, bife acebolado e vinagrete', 'O clássico brasileiro que nunca erra. 🇧🇷'],
  ['Escondidinho de carne moída', 'Purê cremoso por cima, queijo gratinado. Conforto em forma de comida!'],
  ['Sopa de legumes com frango', 'Leve, saudável e perfeita pra noite fria. 🍲'],
  ['Pizza caseira de frigideira', 'Massa pronta, molho, queijo e o recheio que tiver na geladeira! 🍕'],
  ['Strogonoff de frango com batata palha', 'O queridinho das casas brasileiras. Arroz branquinho do lado!'],
  ['Omelete recheada com salada', 'Jantar leve em 10 minutos. Recheia com queijo, tomate e presunto. 🍳'],
  ['Yakisoba de legumes', 'Macarrão, legumes crocantes e molho shoyu. Sabor de restaurante! 🍜'],
];
module.exports = { name: 'jantar', aliases: ['ideiajantar','jantarhoje'], description: 'Ideia de jantar: $jantar',
 async run(sock, msg) {
  const item = vida.sorteia(ITENS);
  await responder(sock, msg.key.remoteJid, msg, '🍽️ *JANTAR DE HOJE*\n━━━━━━━━━━━━━━━\n🍽️ *' + item[0] + '*\n' + item[1] + '\n━━━━━━━━━━━━━━━\nNão gostou? Manda $jantar de novo que eu troco! 😄');
 } };
