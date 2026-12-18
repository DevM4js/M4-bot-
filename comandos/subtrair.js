// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ativo={};
function gerar(){const a=60+Math.floor(Math.random()*240),b=15+Math.floor(Math.random()*(a-30));return{q:a+' − '+b,r:a-b,exp:a+'−'+b+' = '+(a-b)+'. Dica: conte de '+b+' até '+a+'.'};}
module.exports={name:'subtrair',aliases:[],description:'Desafio De Subtrair com correção e dica',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=parseFloat((args[0]||'').replace(',','.'));
  if(ativo[jid]&&args.length){const a=ativo[jid];
   if(resp===a.r){delete ativo[jid];await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$subtrair* pra outro desafio!');}
   else await responder(sock,jid,msg,'❌ Não é '+args[0]+'. Pensa de novo: *'+a.q+' = ?*\n✍️ *$subtrair <resposta>*');
   return;}
  const d=gerar();ativo[jid]=d;
  await responder(sock,jid,msg,'➖ *DESAFIO DE SUBTRAIR*\n━━━━━━━━━━━━━━━\n\n🧮 Quanto é *'+d.q+'*?\n\n✍️ Responda: *$subtrair <número>*');
 }};
