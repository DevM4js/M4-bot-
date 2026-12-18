// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
module.exports={name:'contarmembros',aliases:['totalmembros'],description:'Conta membros, ADMs e membros comuns do grupo (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const meta=await sock.groupMetadata(jid); const parts=meta.participants||[];
  const adms=parts.filter(p=>p.admin).length;
  await responder(sock,jid,msg,'👥 *CONTAGEM DO GRUPO*\n'+SEP+'\n👥 Total de membros: *'+parts.length+'*\n🛡️ ADMs: *'+adms+'*\n🙋 Membros comuns: *'+(parts.length-adms)+'*'); } };
