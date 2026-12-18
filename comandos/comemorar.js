// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} tá comemorando junto com {alvo} 🎉🥳","É festa! {autor} e {alvo} comemorando em grande estilo 🎊","{alvo}, bora comemorar com {autor} que hoje é dia de vitória 🏆","Confete pra todo lado: {autor} chamou {alvo} pra festa 🎈"];
const SOLO=["{autor} tá comemorando sozinho, mas com estilo 🎉","Festa solo de {autor}! Quem vem? 🥳"];
module.exports={name:"comemorar",aliases:[],description:"Comemora com alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🎉 *COMEMORAÇÃO*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"happy",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
