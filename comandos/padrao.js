// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'padrao',aliases:[],description:"Complete o padrão de emojis",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const conjuntos=[['🔴','🔵'],['⭐','🌙'],['🍎','🍌'],['🐶','🐱'],['☀️','🌧️'],['⚽','🏀'],['🌸','🌻'],['🚗','✈️']];
 const arg=(args[0]||'').trim();
 if(!estado.has(jid)||!arg||arg==='novo'){
  const par=conjuntos[Math.floor(Math.random()*conjuntos.length)];
  const tipo=Math.floor(Math.random()*4);let seq=[],resp,logica;
  if(tipo===0){seq=[par[0],par[1],par[0],par[1],par[0],par[1]];resp=par[0];logica='alternando um e outro';}
  else if(tipo===1){seq=[par[0],par[0],par[1],par[0],par[0],par[1]];resp=par[0];logica='dois de um, um do outro';}
  else if(tipo===2){seq=[par[0],par[1],par[1],par[0],par[1],par[1]];resp=par[0];logica='um de um, dois do outro';}
  else{seq=[par[0],par[1],par[1],par[0],par[0],par[0]];resp=par[1];logica='a quantidade dobra a cada troca: 1, 2, 3...';}
  estado.set(jid,{seq,resp,logica,par});
  return responder(sock,jid,msg,'🧩 *COMPLETE O PADRÃO*\n━━━━━━━━━━━━━━━\n'+seq.join(' ')+' ❓\n\n👉 Qual emoji vem depois? Copie e envie:\n*$padrao '+par[0]+'* ou *$padrao '+par[1]+'*');}
 const j=estado.get(jid);
 if(arg===j.resp){estado.delete(jid);
  return responder(sock,jid,msg,'🧩 *COMPLETE O PADRÃO*\n━━━━━━━━━━━━━━━\n✅ *Acertou, '+nome+'!* '+j.seq.join(' ')+' '+j.resp+'\n💡 Lógica: '+j.logica+'.\n▶️ Novo padrão: *$padrao*');}
 if(j.par.includes(arg))return responder(sock,jid,msg,'❌ Não é esse, '+nome+'! Olhe de novo:\n'+j.seq.join(' ')+' ❓\n👉 *$padrao '+j.par[0]+'* ou *$padrao '+j.par[1]+'*');
 return responder(sock,jid,msg,'⚠️ Responda com um dos emojis do padrão: *$padrao '+j.par[0]+'* ou *$padrao '+j.par[1]+'*');
} };
