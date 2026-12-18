// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} fez um cafuné bem gostoso em {alvo} 🥰","{autor} passou a mão na cabeça de {alvo} com todo o carinho do mundo 💛","Cafuné liberado! {autor} caprichou no carinho em {alvo} ✨","{alvo} ganhou cafuné VIP de {autor}. Agora é só relaxar 😌"];
const SOLO=["{autor} pediu cafuné pro bot… e ganhou! 🥰","Sem ninguém pra fazer cafuné, {autor} fez em si mesmo 😂"];
module.exports={name:"cafune",aliases:[],description:"Faz cafuné em alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🥰 *CAFUNÉ*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"pat",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
