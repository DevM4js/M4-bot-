// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} fez uma reverência respeitosa pra {alvo} 🙇✨","Respeito máximo: {autor} se curvou diante de {alvo} 👑","{alvo} recebeu reverência de realeza de {autor} 🏰","{autor} reconhece a grandeza de {alvo} 🙇💛"];
const SOLO=["{autor} fez reverência pro grupo todo 🙇","Reverência elegante de {autor} ✨"];
module.exports={name:"reverencia",aliases:[],description:"Faz reverência pra alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🙇 *REVERÊNCIA*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"wave",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
