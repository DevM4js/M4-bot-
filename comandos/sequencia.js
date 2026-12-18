// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'sequencia',aliases:[],description:"Complete a sequência numérica",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const arg=(args[0]||'').toLowerCase();
 if(!estado.has(jid)||arg===''||arg==='novo'){
  const tipo=Math.floor(Math.random()*6);let seq=[],resp,dica;
  if(tipo===0){const ini=2+Math.floor(Math.random()*20),passo=2+Math.floor(Math.random()*9);
   seq=[0,1,2,3,4].map(i=>ini+i*passo);resp=ini+5*passo;dica='soma sempre o mesmo valor';}
  else if(tipo===1){const ini=2+Math.floor(Math.random()*5),razao=2+Math.floor(Math.random()*2);
   seq=[0,1,2,3,4].map(i=>ini*Math.pow(razao,i));resp=ini*Math.pow(razao,5);dica='multiplica sempre pelo mesmo valor';}
  else if(tipo===2){const ini=1+Math.floor(Math.random()*6);
   seq=[0,1,2,3,4].map(i=>(ini+i)*(ini+i));resp=(ini+5)*(ini+5);dica='são números ao quadrado';}
  else if(tipo===3){let a=1+Math.floor(Math.random()*5),b=a+1+Math.floor(Math.random()*5);seq=[a,b];
   for(let i=0;i<3;i++)seq.push(seq[seq.length-1]+seq[seq.length-2]);
   resp=seq[4]+seq[3];dica='cada número é a soma dos dois anteriores';}
  else if(tipo===4){const primos=[2,3,5,7,11,13,17,19,23,29,31,37];
   const ini=Math.floor(Math.random()*6);seq=primos.slice(ini,ini+5);resp=primos[ini+5];dica='são números primos';}
  else{const ini=1+Math.floor(Math.random()*10);let passo=2+Math.floor(Math.random()*4);seq=[ini];
   for(let i=0;i<4;i++){seq.push(seq[seq.length-1]+passo);passo+=2;}
   resp=seq[4]+passo;dica='o salto aumenta de 2 em 2';}
  estado.set(jid,{seq,resp,dica});
  return responder(sock,jid,msg,'🔢 *COMPLETE A SEQUÊNCIA*\n━━━━━━━━━━━━━━━\n🧩 '+seq.join(', ')+', *?*\n\n👉 Qual é o próximo número? *$sequencia <número>*\n💡 Pedir dica: *$sequencia dica*');}
 const j=estado.get(jid);
 if(arg==='dica')return responder(sock,jid,msg,'💡 *Dica:* '+j.dica+'.\n🧩 '+j.seq.join(', ')+', ?\n👉 *$sequencia <número>*');
 if(arg==='desistir'){estado.delete(jid);
  return responder(sock,jid,msg,'🔢 *SEQUÊNCIA*\n━━━━━━━━━━━━━━━\n🏳️ A resposta era *'+j.resp+'* ('+j.dica+').\n▶️ Nova: *$sequencia*');}
 const resp=parseInt(arg);
 if(isNaN(resp))return responder(sock,jid,msg,'⚠️ Responda um número: *$sequencia 42*');
 if(resp===j.resp){estado.delete(jid);
  return responder(sock,jid,msg,'🔢 *COMPLETE A SEQUÊNCIA*\n━━━━━━━━━━━━━━━\n✅ *Acertou, '+nome+'!* '+j.seq.join(', ')+', *'+j.resp+'*\n💡 Lógica: '+j.dica+'.\n▶️ Nova sequência: *$sequencia*');}
 return responder(sock,jid,msg,'❌ Não é '+resp+', '+nome+'! Pense de novo:\n🧩 '+j.seq.join(', ')+', ?\n💡 *$sequencia dica* se precisar de ajuda.');
} };
