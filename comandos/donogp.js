// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
module.exports={name:'donogp',aliases:['donodogrupo'],description:'Mostra quem é o dono/criador do grupo (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const meta=await sock.groupMetadata(jid); const parts=meta.participants||[];
  const dono=meta.owner||(parts.find(p=>p.admin==='superadmin')||{}).id;
  if(!dono){ await responder(sock,jid,msg,'👑 Não consegui identificar o dono desse grupo 😅'); return; }
  await sock.sendMessage(jid,{text:'👑 *DONO DO GRUPO*\n'+SEP+'\nO grupo *'+(meta.subject||'')+'* pertence a @'+numeroDe(dono)+' 👑',mentions:[dono]},{quoted:msg}); } };
