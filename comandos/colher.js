// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $colher: plantação pronta colhe a fazenda; senão colhe plantas
// selvagens (5 min de espera, chance de rara) pro $mercador.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const missoes = require('../utils/missoes');
const novos3 = require('../utils/novos3');
const COOLDOWN_MS = 5 * 60 * 1000;
module.exports = { name: 'colher', aliases: ['colherplantas', 'ervas'], description: 'Colher plantas/ervas pra vender no mercador',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  const { id, u } = r.resolverConta(msg, sock);
  if (!u) { await responder(sock, jid, msg, 'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  if (u.plantacao && Date.now() >= u.plantacao.prontaEm) { await novos3.colher(sock, msg); return; }
  const agora = Date.now();
  const falta = COOLDOWN_MS - (agora - (u.ultimoColher || 0));
  if (falta > 0) { await responder(sock, jid, msg, `⏳ Aguarde ${missoes.tempoRestante(falta)} para colher novamente\n🌿 As plantas ainda tão crescendo!`); return; }
  u.ultimoColher = agora;
  const achados = [];
  const vezes = 2 + Math.floor(Math.random() * 3);
  for (let i = 0; i < vezes; i++) {
    const sorte = Math.random() * 100;
    const planta = sorte < 1 ? 'raizlendaria' : sorte < 8 ? 'flordourada' : sorte < 35 ? 'cogumelo' : 'ervamedicinal';
    u.inventario.push(planta); achados.push(planta);
  }
  missoes.registrar(u, 'colher', achados.length);
  r.save(id, u);
  const depois = r.addXP(id, 8);
  const linhas = achados.map(pid => { const m = r.minerioPorId(pid); return `${m.emoji} ${m.nome} (${m.raridade}) — vende por ${m.precoVenda}`; }).join('\n');
  await responder(sock, jid, msg, `🌿 *COLHEITA SELVAGEM!*\n${vida.SEP}\n${linhas}\n${vida.SEP}\n✨ +8 XP RPG${depois.subiu ? `\n🎉 SUBIU PRO NÍVEL RPG ${depois.level}!` : ''}\n💰 Vende no $mercador • 🎯 $missoes\n⏳ Próxima colheita em 5 min.`);
 } };
