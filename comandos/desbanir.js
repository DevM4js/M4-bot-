// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
module.exports={name:'desbanir',aliases:['readicionar'],description:'Readiciona uma pessoa removida ao grupo: $desbanir @pessoa ou número (só ADM)',
 async run(sock,msg,args){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const m=(msg.message&&msg.message.extendedTextMessage&&msg.message.extendedTextMessage.contextInfo&&msg.message.extendedTextMessage.contextInfo.mentionedJid)||[];
  let alvo=m[0]||null;
  if(!alvo){ const digitos=(args[0]||'').replace(/[^0-9]/g,''); if(digitos.length>=10) alvo=digitos+'@s.whatsapp.net'; }
  if(!alvo){ await responder(sock,jid,msg,'↩️ *DESBANIR*\n'+SEP+'\nUse: $desbanir @pessoa ou $desbanir <número com DDD>'); return; }
  try{ await sock.groupParticipantsUpdate(jid,[alvo],'add');
   await responder(sock,jid,msg,'↩️ *DESBANIDO!* 🎉\n'+SEP+'\n@'+numeroDe(alvo)+' foi readicionado(a) ao grupo. Bem-vindo(a) de volta!');
  }catch(e){ await responder(sock,jid,msg,'😅 Não consegui readicionar @'+numeroDe(alvo)+'.\nPode ser privacidade da pessoa (só ela pode entrar pelo link) ou o bot precisa ser ADM do grupo. Manda o link com $linkgp!'); } } };
