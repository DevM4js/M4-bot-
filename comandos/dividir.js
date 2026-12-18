// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ativo={};
function gerar(){const b=2+Math.floor(Math.random()*11),r=3+Math.floor(Math.random()*14);return{q:(b*r)+' ÷ '+b,r:r,exp:(b*r)+'÷'+b+' = '+r+', porque '+b+'×'+r+' = '+(b*r)+'.'};}
module.exports={name:'dividir',aliases:[],description:'Desafio De Dividir com correção e dica',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=parseFloat((args[0]||'').replace(',','.'));
  if(ativo[jid]&&args.length){const a=ativo[jid];
   if(resp===a.r){delete ativo[jid];await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$dividir* pra outro desafio!');}
   else await responder(sock,jid,msg,'❌ Não é '+args[0]+'. Pensa de novo: *'+a.q+' = ?*\n✍️ *$dividir <resposta>*');
   return;}
  const d=gerar();ativo[jid]=d;
  await responder(sock,jid,msg,'➗ *DESAFIO DE DIVIDIR*\n━━━━━━━━━━━━━━━\n\n🧮 Quanto é *'+d.q+'*?\n\n✍️ Responda: *$dividir <número>*');
 }};
