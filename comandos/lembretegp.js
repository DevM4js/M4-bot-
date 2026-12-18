// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock,msg){ const jid=msg.key.remoteJid;
 if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'👥 *SÓ EM GRUPO*\n'+SEP+'\nEsse comando funciona dentro de um grupo, tá?'); return false; }
 if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 *SÓ ADM*\n'+SEP+'\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
 return true; }
function numeroDe(jid){ return String(jid||'').split('@')[0].replace(/[^0-9]/g,''); }
module.exports={name:'lembretegp',aliases:['lembrargp'],description:'Agenda um lembrete no grupo: $lembretegp <minutos> <texto> (só ADM)',
 async run(sock,msg,args){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const minutos=parseInt(args[0]); const texto=args.slice(1).join(' ').trim();
  if(!minutos||minutos<1||minutos>1440||!texto){ await responder(sock,jid,msg,'⏰ *LEMBRETE DO GRUPO*\n'+SEP+'\nUse: $lembretegp <minutos> <texto>\nEx: $lembretegp 30 reunião do clã!\n(Máximo 1440 min = 24h)'); return; }
  const quem=msg.pushName||'ADM';
  const t=setTimeout(()=>{ sock.sendMessage(jid,{text:'⏰ *LEMBRETE!*\n'+SEP+'\n📌 '+texto+'\n\nAgendado por '+quem+' há '+minutos+' min.'}).catch(()=>{}); },minutos*60*1000);
  if(t.unref) t.unref();
  await responder(sock,jid,msg,'⏰ *LEMBRETE AGENDADO!* ✅\n'+SEP+'\n📌 '+texto+'\n🕐 Daqui a *'+minutos+' minuto(s)* eu aviso aqui no grupo.'); } };
