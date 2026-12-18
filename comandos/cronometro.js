// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const ativos=new Map();
const fmt=ms=>{ const s=Math.floor(ms/1000); const h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60; const p=n=>String(n).padStart(2,'0'); return (h?p(h)+':':'')+p(m)+':'+p(ss)+'.'+Math.floor(ms%1000/100); };
module.exports={name:'cronometro',aliases:[],description:'Cronômetro por pessoa/grupo com voltas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const quem=msg.key.participant||jid; const chave=jid+'|'+quem;
  const acao=(args[0]||'').toLowerCase(); const atual=ativos.get(chave);
  if(acao==='iniciar'||acao==='comecar'||acao==='start'){ ativos.set(chave,{inicio:Date.now(),voltas:[]});
   await responder(sock,jid,msg,'⏱️ *CRONÔMETRO INICIADO!*\n━━━━━━━━━━━━━━━\nValendo, '+(msg.pushName||'campeão')+'! 🏁\n\n• $cronometro volta — marca volta\n• $cronometro ver — tempo atual\n• $cronometro parar — encerra'); return; }
  if(!atual){ await responder(sock,jid,msg,'⏱️ *CRONÔMETRO*\n━━━━━━━━━━━━━━━\nNenhum cronômetro rodando pra você aqui.\n\n▶️ Comece com: $cronometro iniciar'); return; }
  const tempo=Date.now()-atual.inicio;
  if(acao==='volta'){ atual.voltas.push(tempo); const ant=atual.voltas.length>1?atual.voltas[atual.voltas.length-2]:0;
   await responder(sock,jid,msg,'🏁 *VOLTA '+atual.voltas.length+'*\n━━━━━━━━━━━━━━━\n⏱️ Tempo da volta: *'+fmt(tempo-ant)+'*\n🕐 Tempo total: *'+fmt(tempo)+'*'); return; }
  if(acao==='parar'||acao==='stop'){ ativos.delete(chave);
   let voltas=''; atual.voltas.forEach((v,i)=>{ voltas+='\n🏁 Volta '+(i+1)+': '+fmt(v); });
   await responder(sock,jid,msg,'🛑 *CRONÔMETRO PARADO!*\n━━━━━━━━━━━━━━━\n⏱️ Tempo final: *'+fmt(tempo)+'*'+voltas); return; }
  await responder(sock,jid,msg,'⏱️ *CRONÔMETRO RODANDO*\n━━━━━━━━━━━━━━━\n🕐 Tempo atual: *'+fmt(tempo)+'*\n🏁 Voltas: '+atual.voltas.length+'\n\nUse $cronometro volta ou $cronometro parar'); } };
