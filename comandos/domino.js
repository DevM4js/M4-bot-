// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'domino',aliases:[],description:"Jogo de dominó: encaixe suas peças",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const pecas=()=>{const p=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)p.push([a,b]);
  for(let i=p.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[p[i],p[k]]=[p[k],p[i]];}return p;};
 const mostra=p=>'['+p[0]+'|'+p[1]+']';
 const arg=(args[0]||'').toLowerCase();
 if(!estado.has(jid)||arg==='novo'||arg===''){
  const monte=pecas(),mao=monte.splice(0,7),mesa=monte.splice(0,1)[0];
  estado.set(jid,{mao,mesa,monte,pontas:[mesa[0],mesa[1]]});
  const j=estado.get(jid);
  return responder(sock,jid,msg,'🁢 *DOMINÓ*\n━━━━━━━━━━━━━━━\n🎲 Peça na mesa: *'+mostra(mesa)+'*\n👤 Sua mão, '+nome+':\n'+mao.map((p,i)=>(i+1)+'️⃣ '+mostra(p)).join('  ')+'\n━━━━━━━━━━━━━━━\n👉 Jogue uma peça que encaixe nas pontas *'+j.pontas[0]+'* ou *'+j.pontas[1]+'*: *$domino 1*\n👉 Sem peça? *$domino comprar*');}
 const j=estado.get(jid);
 if(arg==='comprar'){
  if(!j.monte.length)return responder(sock,jid,msg,'⚠️ O monte acabou! Jogue uma peça ou comece de novo: *$domino novo*');
  j.mao.push(j.monte.pop());
  return responder(sock,jid,msg,'🁢 *DOMINÓ*\n━━━━━━━━━━━━━━━\n🛒 Você comprou uma peça!\n🎲 Pontas da mesa: *'+j.pontas[0]+'* e *'+j.pontas[1]+'*\n👤 Sua mão ('+j.mao.length+'):\n'+j.mao.map((p,i)=>(i+1)+'️⃣ '+mostra(p)).join('  ')+'\n👉 *$domino <número>* ou *$domino comprar*');}
 const idx=parseInt(arg)-1;
 if(isNaN(idx)||idx<0||idx>=j.mao.length)return responder(sock,jid,msg,'⚠️ Escolha uma peça de *1 a '+j.mao.length+'* ou *$domino comprar*');
 const peca=j.mao[idx];
 const encaixa=peca.includes(j.pontas[0])||peca.includes(j.pontas[1]);
 if(!encaixa)return responder(sock,jid,msg,'❌ A peça '+mostra(peca)+' não encaixa nas pontas *'+j.pontas[0]+'* e *'+j.pontas[1]+'*!\n👉 Jogue outra ou *$domino comprar*');
 j.mao.splice(idx,1);
 if(peca[0]===j.pontas[0])j.pontas[0]=peca[1];
 else if(peca[1]===j.pontas[0])j.pontas[0]=peca[0];
 else if(peca[0]===j.pontas[1])j.pontas[1]=peca[1];
 else j.pontas[1]=peca[0];
 if(j.mao.length===0){estado.delete(jid);
  return responder(sock,jid,msg,'🁢 *DOMINÓ*\n━━━━━━━━━━━━━━━\n🏆 *BATEU! Você venceu, '+nome+'!* Jogou todas as peças!\n▶️ Novo jogo: *$domino*');}
 return responder(sock,jid,msg,'🁢 *DOMINÓ*\n━━━━━━━━━━━━━━━\n✅ Você jogou *'+mostra(peca)+'*\n🎲 Pontas agora: *'+j.pontas[0]+'* e *'+j.pontas[1]+'*\n👤 Sua mão ('+j.mao.length+'):\n'+j.mao.map((p,i)=>(i+1)+'️⃣ '+mostra(p)).join('  ')+'\n👉 *$domino <número>* ou *$domino comprar*');
} };
