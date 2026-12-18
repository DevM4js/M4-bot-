// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["{autor} colocou uma aliança no dedo de {alvo} 💍✨ Compromisso selado!","Aliança de compromisso: {autor} e {alvo} oficialmente juntos 💛💍","{alvo} aceitou a aliança de {autor}! Que venha a festa 🎉💍","Um anel pra simbolizar o que o coração já sabe: {autor} ❤️ {alvo}","{autor} ajoelhou e entregou a aliança pra {alvo}. Cena de filme! 🎬💍","Aliança brilhando no dedo de {alvo}, presente de {autor} ✨💛"];
module.exports={name:"alianca",aliases:[],description:"Entrega uma aliança simbólica pra alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'💍 *ALIANÇA*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$alianca @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💍 *ALIANÇA*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
