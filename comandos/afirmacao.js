// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Eu sou capaz, eu sou forte e hoje vai dar tudo certo ✨💪","Eu mereço coisas boas e estou aberto(a) pra recebê-las 💛","Meu passado não define meu futuro. Hoje eu recomeço 🌱","Eu sou suficiente exatamente como sou ✨","Cada desafio me deixa mais forte e mais sábio(a) 🔥","Eu escolho paz, gratidão e alegria hoje 🌿💛","O que é meu está a caminho, no tempo certo ⏳✨"];
module.exports={name:"afirmacao",aliases:[],description:"Afirmação positiva pra começar bem",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='✨ *AFIRMAÇÃO DO DIA*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
