// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} deu um beijo carinhoso na testa de {alvo} 😘","Beijo na testa é respeito e carinho: {autor} mandou pra {alvo} 💛","{alvo} recebeu aquele beijo na testa que acalma tudo ✨","{autor} beijou a testa de {alvo}. Cena de filme 🎬"];
const SOLO=["{autor} mandou um beijo na testa pro bot. Obrigado! 😘","Beijo na testa virtual enviado por {autor} 💛"];
module.exports={name:"beijotesta",aliases:[],description:"Beija a testa de alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😘 *BEIJO NA TESTA*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"kiss",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
