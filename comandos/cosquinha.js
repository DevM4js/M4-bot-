// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} atacou {alvo} com cosquinhas sem piedade 🤣","Cócegas nível máximo! {alvo} não aguenta mais rir 😂","{autor} achou o ponto fraco de {alvo}: cosquinha! 🪶","{alvo} tentou fugir, mas {autor} foi mais rápido nas cosquinhas 😆"];
const SOLO=["{autor} tentou fazer cosquinha em si mesmo. Não funcionou 😂","Cosquinha no ar! {autor} tá rindo sozinho 🤣"];
module.exports={name:"cosquinha",aliases:[],description:"Faz cosquinha em alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🤣 *COSQUINHA*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"tickle",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
