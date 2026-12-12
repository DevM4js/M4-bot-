// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const nv = require('../utils/nivel');
const vida = require('../utils/vida');
const { idDoRemetente } = require('../utils/identidade');
const { patenteDono } = require('../utils/grupo');
module.exports = { name:'nivel', aliases:['level','xp','meunivel'], description:'Ver seu nivel e XP',
 async run(sock,msg){
  const id=idDoRemetente(msg,sock);
  if(!id){ await responder(sock, msg.key.remoteJid, msg, 'Não consegui identificar seu número nessa mensagem 😅 Manda de novo que eu mostro seu nível!'); return; }
  const esp=patenteDono(sock,msg);
  if(esp){ const nomeD=msg.pushName||'Chefão';
    await responder(sock, msg.key.remoteJid, msg,
`🐐👑 *PATENTE DO DONO*\n${vida.SEP}\n👤 ${nomeD}\n${esp.emoji} ${esp.nome} Lv.${esp.level}\n${vida.SEP}\nNível máximo do M4 BOT. O GOAT não sobe de nível, ele já tá no topo! 🔥`);
    return; }
  const n=nv.get(id);
  const prog=nv.xpParaProximo(n.xp);
  const nome=msg.pushName||'Você';
  await responder(sock, msg.key.remoteJid, msg,
`⚡ SEU NÍVEL DO BOT (patente)\n${vida.SEP}\n👤 ${nome}\n${n.rank.emoji} ${n.rank.nome} Lv.${n.level}\n✨ XP: ${prog.atual}/${prog.falta} (total: ${n.xp})\n💬 Mensagens: ${n.msgs}\n${vida.SEP}\nCada mensagem vale ${nv.XP_POR_MSG} XP. O nível RPG é outro: sobe jogando ($boss, $minerar, $pescar) e aparece no $statusrpg.\nFaltam ${prog.falta-prog.atual} XP pro próximo nível. Bora! 🚀`);
 } };
