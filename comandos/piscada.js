// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} piscou pra {alvo}… entendeu o recado? 😉","Aquela piscada de {autor} pra {alvo} disse tudo 😏","{alvo} recebeu uma piscada misteriosa de {autor} 👀✨","Piscou, sorriu, conquistou: {autor} tá de olho em {alvo} 💘"];
const SOLO=["{autor} piscou pro bot. Tô de olho também 😉","Piscada misteriosa de {autor} no grupo 👀"];
module.exports={name:"piscada",aliases:[],description:"Pisca pra alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😉 *PISCADA*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"wink",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
