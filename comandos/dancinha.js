// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} fez uma dancinha especial pra {alvo} 💃🕺","Solta o som! {autor} tá dançando pra impressionar {alvo} 🎶","{alvo}, essa dancinha de {autor} foi só pra você ✨","{autor} entrou no ritmo e chamou {alvo} pra dançar junto 🎉"];
const SOLO=["{autor} começou a dançar sozinho no grupo 💃🎶","Dancinha solo de {autor}! Alguém filma isso 📱😂"];
module.exports={name:"dancinha",aliases:[],description:"Faz uma dancinha pra alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💃 *DANCINHA*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"dance",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
