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

module.exports={name:'totaladv',aliases:['rankingadv'],description:'Ranking de advertências do grupo (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const all=db.read('advertencias.json',{});
  const entries=Object.entries(all).filter(([k,v])=>k.startsWith(jid+':')&&Array.isArray(v)&&v.length)
   .sort((a,b)=>b[1].length-a[1].length).slice(0,15);
  if(!entries.length){ await responder(sock,jid,msg,'✅ *SEM ADVERTÊNCIAS*\n'+SEP+'\nNinguém tem advertência nesse grupo. Grupo comportado! 🎉'); return; }
  const total=entries.reduce((t,[,v])=>t+v.length,0);
  await responder(sock,jid,msg,'⚠️ *RANKING DE ADVERTÊNCIAS*\n'+SEP+'\n'+entries.map(([k,v],i)=>(i+1)+'. @'+numeroDe(k.split(':')[1])+' — *'+v.length+' adv*').join('\n')+'\n'+SEP+'\nTotal no grupo: *'+total+' advertência(s)*'); } };
