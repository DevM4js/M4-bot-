// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const BONS = ["Um passageiro fantasma pagou a passagem com moedas de ouro antigas.", "Você achou uma mala esquecida cheia de joias no vagão 7."];
const NEUTRO = "Você vendeu os bilhetes antigos pra um colecionador.";
const RUIM = "O trem atravessou você. A sensação foi péssima e doeu.";
module.exports = { name: "tremfantasma", aliases: [], description: "Ele passa à meia-noite numa estação que não existe mais.",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '🚂 *TREM FANTASMA*\n━━━━━━━━━━━━━━━\nEle passa à meia-noite numa estação que não existe mais.\n\n⚔️ Pra se aventurar você precisa de conta RPG!\nCria a sua com *$criarconta* e volta aqui.'); return; }
  const agora = Date.now();
  const falta = 240000 - (agora - (u.ultimaAventuraMundo || 0));
  if (falta > 0) { await responder(sock, jid, msg, '⏳ *TREM FANTASMA*\n━━━━━━━━━━━━━━━\nVocê ainda tá se recuperando da última aventura!\n🕐 Aguarde *' + missoes.tempoRestante(falta) + '* pra explorar de novo.'); return; }
  u.ultimaAventuraMundo = agora;
  const bonusNivel = Math.min(60, Math.max(0, (u.level || 1) - 1) * 3);
  const sorte = Math.random() * 100;
  let texto, xp;
  if (sorte < 55) {
    const ganho = 35 + Math.floor(Math.random() * (100 - 35 + 1)) + bonusNivel;
    const res = r.creditar(u, ganho);
    xp = 12 + Math.floor(Math.random() * 8);
    texto = BONS[Math.floor(Math.random() * BONS.length)] + '\n\n💰 Você ganhou *' + res.creditado + ' moedas*!' + r.avisoTeto(res);
  } else if (sorte < 85) {
    const ganho = Math.max(5, Math.floor(35 / 2)) + Math.floor(Math.random() * 15);
    const res = r.creditar(u, ganho);
    xp = 8 + Math.floor(Math.random() * 6);
    texto = NEUTRO + '\n\n💰 Você ganhou *' + res.creditado + ' moedas*.' + r.avisoTeto(res);
  } else {
    const dano = 5 + Math.floor(Math.random() * 11);
    const perda = Math.min(Math.max(0, u.moedas || 0), 5 + Math.floor(Math.random() * 20));
    u.moedas = Math.max(0, (u.moedas || 0) - perda);
    u.vida = Math.max(10, (u.vida || 100) - dano);
    xp = 5;
    texto = RUIM + '\n\n💔 -' + dano + ' de vida (restam ' + u.vida + ')' + (perda > 0 ? '\n🪙 Você perdeu ' + perda + ' moedas no caminho.' : '');
  }
  r.save(id, u);
  r.addXP(id, xp);
  await responder(sock, jid, msg, '🚂 *TREM FANTASMA*\n━━━━━━━━━━━━━━━\n' + texto + '\n✨ +' + xp + ' XP\n\n🗺️ Explora outro lugar depois — tenta $mapatesouro ou $portalsecreto!');
 } };
