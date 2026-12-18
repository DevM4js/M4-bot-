// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} ficou felizão só de ver {alvo} 😄💛","A felicidade de {autor} aumentou 200% perto de {alvo} ✨","{alvo} é o motivo do sorrisão de {autor} hoje 😁","{autor} tá radiante e a culpa é de {alvo} 🌞"];
const SOLO=["{autor} tá felizão hoje, sem motivo nenhum 😄","Felicidade contagiante de {autor} no grupo 🌞✨"];
module.exports={name:"felizao",aliases:[],description:"Mostra felicidade pra alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😄 *FELIZÃO*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"happy",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
