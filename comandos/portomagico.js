// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const BONS = ["Um capitão élfico te contratou pra descarregar caixas de cristais.", "Você ganhou no jogo de dados dos marinheiros (sem trapacear, quase)."];
const NEUTRO = "Você ajudou a amarrar os navios e ganhou um trocado.";
const RUIM = "Uma caixa levitante caiu no seu pé. Magia também machuca.";
module.exports = { name: "portomagico", aliases: [], description: "Navios voadores, mercadores de outro mundo e cheiro de maresia arcana.",
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, '⚓ *PORTO MÁGICO*\n━━━━━━━━━━━━━━━\nNavios voadores, mercadores de outro mundo e cheiro de maresia arcana.\n\n⚔️ Pra se aventurar você precisa de conta RPG!\nCria a sua com *$criarconta* e volta aqui.'); return; }
  const agora = Date.now();
  const falta = 180000 - (agora - (u.ultimaAventuraMundo || 0));
  if (falta > 0) { await responder(sock, jid, msg, '⏳ *PORTO MÁGICO*\n━━━━━━━━━━━━━━━\nVocê ainda tá se recuperando da última aventura!\n🕐 Aguarde *' + missoes.tempoRestante(falta) + '* pra explorar de novo.'); return; }
  u.ultimaAventuraMundo = agora;
  const bonusNivel = Math.min(60, Math.max(0, (u.level || 1) - 1) * 3);
  const sorte = Math.random() * 100;
  let texto, xp;
  if (sorte < 55) {
    const ganho = 25 + Math.floor(Math.random() * (75 - 25 + 1)) + bonusNivel;
    const res = r.creditar(u, ganho);
    xp = 12 + Math.floor(Math.random() * 8);
    texto = BONS[Math.floor(Math.random() * BONS.length)] + '\n\n💰 Você ganhou *' + res.creditado + ' moedas*!' + r.avisoTeto(res);
  } else if (sorte < 85) {
    const ganho = Math.max(5, Math.floor(25 / 2)) + Math.floor(Math.random() * 15);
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
  await responder(sock, jid, msg, '⚓ *PORTO MÁGICO*\n━━━━━━━━━━━━━━━\n' + texto + '\n✨ +' + xp + ' XP\n\n🗺️ Explora outro lugar depois — tenta $mapatesouro ou $portalsecreto!');
 } };
