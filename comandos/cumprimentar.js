// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} cumprimentou {alvo} com um high five estiloso 🙌","Toca aqui! {autor} e {alvo} mandaram bem demais ✋🔥","Cumprimento de respeito entre {autor} e {alvo} 🤜🤛","{alvo} recebeu o cumprimento oficial de {autor} 😎"];
const SOLO=["{autor} cumprimentou o bot. Toca aqui! 🙌","High five no ar de {autor} ✋"];
module.exports={name:"cumprimentar",aliases:[],description:"Cumprimenta alguém com high five (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🙌 *CUMPRIMENTO*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"highfive",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
