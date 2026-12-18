// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
module.exports={name:'listamembros',aliases:['membros'],description:'Lista os membros do grupo marcando pelo nome (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const meta=await sock.groupMetadata(jid); const parts=meta.participants||[];
  const mostrar=parts.slice(0,50);
  const linhas=mostrar.map((p,i)=>(i+1)+'. @'+numeroDe(p.id)+(p.admin==='superadmin'?' 👑':(p.admin?' 🛡️':''))).join('\n');
  await sock.sendMessage(jid,{text:'👥 *MEMBROS DO GRUPO* ('+parts.length+')\n'+SEP+'\n'+linhas+(parts.length>50?'\n\n...e mais '+(parts.length-50)+' membro(s)':''),mentions:mostrar.map(p=>p.id)},{quoted:msg}); } };
