// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
module.exports={name:'criacaogp',aliases:['idadegp'],description:'Mostra quando o grupo foi criado e a idade dele (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const meta=await sock.groupMetadata(jid);
  if(!meta.creation){ await responder(sock,jid,msg,'🎂 O WhatsApp não informou a data de criação desse grupo 😅'); return; }
  const criado=new Date(meta.creation*1000);
  const dias=Math.floor((Date.now()-criado.getTime())/86400000);
  const anos=Math.floor(dias/365), meses=Math.floor((dias%365)/30);
  await responder(sock,jid,msg,'🎂 *CRIAÇÃO DO GRUPO*\n'+SEP+'\n📅 Criado em: *'+criado.toLocaleDateString('pt-BR')+'*\n⏳ Idade: *'+dias+' dia(s)*'+(anos>0?' ('+anos+' ano(s) e '+meses+' mês(es))':'')+'\n👥 Membros hoje: *'+((meta.participants||[]).length)+'*'); } };
