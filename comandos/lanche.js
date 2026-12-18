// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $lanche: ideia de lanche pra hoje.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const ITENS = [
  ['Misto quente na chapa', 'Presunto, queijo derretendo e pão crocante. Simples e perfeito! 🧀'],
  ['Tapioca de queijo com tomate', 'Leve, rápida e sem glúten. Um cafezinho do lado cai bem! ☕'],
  ['Vitamina de banana com aveia', 'Energia pura no copo. Bate com leite gelado! 🍌'],
  ['Pão de queijo com café', 'O combo mineiro mais amado do Brasil. 🧀☕'],
  ['Sanduíche natural de frango', 'Pão integral, frango desfiado, cenoura e alface. Fresquinho! 🥪'],
  ['Bolo de cenoura com chocolate', 'Se tiver na geladeira, nem pensa duas vezes. 🥕🍫'],
  ['Frutas com iogurte e granola', 'Colorido, saudável e mata a fome da tarde. 🍓'],
  ['Pastel de queijo', 'Crocante por fora, queijo puxando por dentro. Um só nunca basta! 😋'],
];
module.exports = { name: 'lanche', aliases: ['ideialanche','lanchehoje'], description: 'Ideia de lanche: $lanche',
 async run(sock, msg) {
  const item = vida.sorteia(ITENS);
  await responder(sock, msg.key.remoteJid, msg, '🥪 *LANCHE DE HOJE*\n━━━━━━━━━━━━━━━\n🍽️ *' + item[0] + '*\n' + item[1] + '\n━━━━━━━━━━━━━━━\nNão gostou? Manda $lanche de novo que eu troco! 😄');
 } };
