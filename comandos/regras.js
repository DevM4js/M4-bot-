// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'regras',aliases:['rules'],description:'Regras do grupo',
 async run(sock,msg){ const jid=msg.key.remoteJid; const all=db.read('regras.json',{}); const list=all[jid]||['Respeite todo mundo','Sem spam','Sem link sem permissao','Sem conteudo +18 sem consentimento'];
  await responder(sock,jid,msg,'*Regras do grupo*\n\n'+list.map((r,i)=>(i+1)+'. '+r).join('\n')+'\n\nADM adiciona com $addregra e remove com $delregra'); } };
