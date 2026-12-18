// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} tá todo orgulhoso olhando pra {alvo} 😌✨","Aquele sorrisinho de quem sabe que mandou bem: {autor} pra {alvo} 😏","{autor} fez pose de orgulhoso. {alvo} que lute 😎","Orgulho nível máximo de {autor} na frente de {alvo} 🏆"];
const SOLO=["{autor} tá orgulhoso de si mesmo, e com razão 😌","Pose de orgulhoso ativada por {autor} 😎"];
module.exports={name:"orgulhoso",aliases:[],description:"Mostra orgulho pra alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😌 *ORGULHOSO*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"smug",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
