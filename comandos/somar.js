// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ativo={};
function gerar(){const a=12+Math.floor(Math.random()*180),b=9+Math.floor(Math.random()*140);return{q:a+' + '+b,r:a+b,exp:a+'+'+b+' = '+(a+b)+'. Dica: some as dezenas e depois as unidades.'};}
module.exports={name:'somar',aliases:[],description:'Desafio De Somar com correção e dica',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=parseFloat((args[0]||'').replace(',','.'));
  if(ativo[jid]&&args.length){const a=ativo[jid];
   if(resp===a.r){delete ativo[jid];await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$somar* pra outro desafio!');}
   else await responder(sock,jid,msg,'❌ Não é '+args[0]+'. Pensa de novo: *'+a.q+' = ?*\n✍️ *$somar <resposta>*');
   return;}
  const d=gerar();ativo[jid]=d;
  await responder(sock,jid,msg,'➕ *DESAFIO DE SOMAR*\n━━━━━━━━━━━━━━━\n\n🧮 Quanto é *'+d.q+'*?\n\n✍️ Responda: *$somar <número>*');
 }};
