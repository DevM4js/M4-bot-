// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} empurrou {alvo} pra longe de brincadeira 💨😂","YEET! {alvo} voou com o empurrão de {autor} 🚀","{autor} mandou {alvo} pra outra dimensão com um empurrão 🤣","Empurrãozinho carinhoso de {autor} em {alvo} (foi de leve, juro) 😅"];
const SOLO=["{autor} empurrou o ar. O ar não revidou 😂","{autor} tentou empurrar o bot. Nem mexeu 😎"];
module.exports={name:"empurrar",aliases:[],description:"Empurra alguém de brincadeira (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💨 *EMPURRÃO*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"yeet",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
