// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Às vezes a gente só precisa de um abraço e de alguém que escute sem julgar. 💭💛","Tá tudo bem não estar bem todo dia. Respira, vai passar. 🌿","Cansado(a) de ser forte o tempo todo, mas sigo firme. 💪💭","Quem vê meu sorriso não imagina as batalhas que eu travo em silêncio. 🌙","Um dia de cada vez. Hoje eu só preciso continuar. ✨","Saudade de quem eu era antes de algumas decepções… mas tô me reconstruindo. 🌱","Nem todo mundo merece saber o que se passa no meu coração. 💭"];
module.exports={name:"desabafo",aliases:[],description:"Frase de desabafo pra aliviar o coração",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💭 *DESABAFO*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
