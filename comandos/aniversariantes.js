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

module.exports={name:'aniversariantes',aliases:['proximosniver'],description:'Próximos aniversários do grupo nos próximos 30 dias (só ADM)',
 async run(sock,msg){ if(!await soAdm(sock,msg)) return; const jid=msg.key.remoteJid;
  const all=db.read('aniversarios.json',{}); const lista=all[jid]||[];
  if(!lista.length){ await responder(sock,jid,msg,'🎂 Nenhum aniversário salvo aqui. Cadastra com $aniversario add <nome> <dia/mes>'); return; }
  const hoje=new Date(); hoje.setHours(0,0,0,0);
  const proximos=lista.map(x=>{ const partes=String(x.data||'').split('/'); const dia=parseInt(partes[0]),mes=parseInt(partes[1]);
   if(!dia||!mes) return null;
   let quando=new Date(hoje.getFullYear(),mes-1,dia);
   if(quando<hoje) quando=new Date(hoje.getFullYear()+1,mes-1,dia);
   return {nome:x.nome,data:x.data,faltam:Math.round((quando-hoje)/86400000)}; })
   .filter(x=>x&&x.faltam<=30).sort((a,b)=>a.faltam-b.faltam);
  if(!proximos.length){ await responder(sock,jid,msg,'🎂 *ANIVERSARIANTES*\n'+SEP+'\nNinguém faz aniversário nos próximos 30 dias.'); return; }
  await responder(sock,jid,msg,'🎂 *PRÓXIMOS ANIVERSÁRIOS* (30 dias)\n'+SEP+'\n'+proximos.map(x=>(x.faltam===0?'🎉 *HOJE* — ':'🎈 ')+'*'+x.nome+'* ('+x.data+')'+(x.faltam===0?'':' — faltam '+x.faltam+' dia(s)')).join('\n')); } };
