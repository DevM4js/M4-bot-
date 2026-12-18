// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $roletarussa: sorte de 1 em 6 (brincadeira, ninguem se machuca).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
module.exports = { name: 'roletarussa', aliases: ['roleta-russa'], description: 'Roleta russa de brincadeira (1 em 6)',
 async run(sock, msg) {
  const nome = msg.pushName || 'jogador';
  const bala = Math.floor(Math.random() * 6) + 1;
  const tiro = Math.floor(Math.random() * 6) + 1;
  if (tiro === bala) {
    await responder(sock, msg.key.remoteJid, msg, `🔫 *ROLETA RUSSA*\n━━━━━━━━━━━━━━━\n💥 BANG! A bala tava na câmara ${bala} e ${nome} caiu na brincadeira! 😵\nCalma, é só zoeira: levanta e tenta de novo. 😄`);
  } else {
    await responder(sock, msg.key.remoteJid, msg, `🔫 *ROLETA RUSSA*\n━━━━━━━━━━━━━━━\n😮‍💨 *CLIQUE!* Câmara ${tiro} vazia... ${nome} sobreviveu!\nA bala tava na câmara ${bala}. Sorte de campeão! 🍀`);
  }
 } };
