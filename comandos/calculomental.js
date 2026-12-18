// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'calculomental',aliases:[],description:"Conta rápida de cabeça contra o relógio",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const arg=(args[0]||'').toLowerCase();
 if(!estado.has(jid)||arg===''||arg==='novo'){
  const tipo=Math.floor(Math.random()*4);let a,b,resp,simbolo;
  if(tipo===0){a=12+Math.floor(Math.random()*88);b=12+Math.floor(Math.random()*88);resp=a+b;simbolo='+';}
  else if(tipo===1){a=30+Math.floor(Math.random()*90);b=5+Math.floor(Math.random()*25);resp=a-b;simbolo='-';}
  else if(tipo===2){a=3+Math.floor(Math.random()*12);b=3+Math.floor(Math.random()*12);resp=a*b;simbolo='×';}
  else{b=3+Math.floor(Math.random()*12);resp=3+Math.floor(Math.random()*12);a=b*resp;simbolo='÷';}
  estado.set(jid,{resp,inicio:Date.now(),conta:a+' '+simbolo+' '+b});
  return responder(sock,jid,msg,'🧮 *CÁLCULO MENTAL*\n━━━━━━━━━━━━━━━\n⏱️ Valendo! Quanto é:\n\n🔢 *'+a+' '+simbolo+' '+b+' = ?*\n\n👉 Responda rápido: *$calculomental <resposta>*');}
 const j=estado.get(jid);
 if(arg==='desistir'){estado.delete(jid);
  return responder(sock,jid,msg,'🧮 *CÁLCULO MENTAL*\n━━━━━━━━━━━━━━━\n🏳️ Era *'+j.conta+' = '+j.resp+'*.\n▶️ Nova conta: *$calculomental*');}
 const resp=parseInt(arg);
 if(isNaN(resp))return responder(sock,jid,msg,'⚠️ Responda só o número: *$calculomental 42*');
 const tempo=((Date.now()-j.inicio)/1000).toFixed(1);
 if(resp===j.resp){estado.delete(jid);
  const nota=tempo<=5?'⚡ *Velocidade da luz!*':tempo<=10?'🔥 *Muito rápido!*':tempo<=20?'✅ *Boa!*':'🐢 *Acertou, mas demorou!*';
  return responder(sock,jid,msg,'🧮 *CÁLCULO MENTAL*\n━━━━━━━━━━━━━━━\n'+nota+' '+nome+', *'+j.conta+' = '+j.resp+'*\n⏱️ Tempo: *'+tempo+'s*\n▶️ Nova conta: *$calculomental*');}
 return responder(sock,jid,msg,'❌ Não é '+resp+', '+nome+'! Tente de novo:\n🔢 *'+j.conta+' = ?*\n👉 *$calculomental <resposta>* (ou *$calculomental desistir*)');
} };
