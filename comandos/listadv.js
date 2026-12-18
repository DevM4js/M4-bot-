// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'listadv',aliases:['advs'],description:'Lista as advertencias do grupo (so admin)',
 async run(sock,msg){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 Só ADM do grupo (ou o dono) pode ver as advertências 🛡️'); return; }
  const all=db.read('advertencias.json',{}); const entries=Object.entries(all).filter(([k])=>k.startsWith(jid+':'));
  if(!entries.length){ await responder(sock,jid,msg,'⚠️ Ninguem tem advertencia nesse grupo.'); return; }
  await responder(sock,jid,msg,'⚠️ *Advertencias do grupo:*\n\n'+entries.map(([k,v])=>'@'+k.split(':')[1].split('@')[0]+': '+v.length+' adv — '+(v[v.length-1]?.motivo||'')).join('\n')); } };
