// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
const db=require('../utils/db');

module.exports={name:'limparadv',aliases:['zeraradv'],description:'Limpa as advertências de uma pessoa: $limparadv @pessoa (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const m=(msg.message&&msg.message.extendedTextMessage&&msg.message.extendedTextMessage.contextInfo&&msg.message.extendedTextMessage.contextInfo.mentionedJid)||[];
  if(!m.length){ await responder(sock,jid,msg,'🧹 Use: $limparadv @pessoa'); return; }
  const all=db.read('advertencias.json',{}); const key=jid+':'+m[0];
  const quantas=(all[key]||[]).length;
  if(!quantas){ await responder(sock,jid,msg,'✅ @'+numeroDe(m[0])+' não tem advertência nenhuma aqui.'); return; }
  delete all[key]; db.write('advertencias.json',all);
  await responder(sock,jid,msg,'🧹 *ADVERTÊNCIAS LIMPAS!*\n'+SEP+'\n@'+numeroDe(m[0])+' teve *'+quantas+' advertência(s)* apagada(s). Ficha limpa! ✨'); } };
