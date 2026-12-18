// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} aplaudiu {alvo} de pé 👏👏👏","Palmas pra {alvo}! {autor} reconheceu o talento 🏆","{alvo} mereceu essa salva de palmas de {autor} 🎭✨","Aplausos merecidos: {autor} tá orgulhoso de {alvo} 💛"];
const SOLO=["{autor} aplaudiu o grupo todo 👏","Palmas de {autor} pra quem tá lendo isso 👏✨"];
module.exports={name:"aplaudir",aliases:[],description:"Aplaude alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='👏 *APLAUSOS*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"highfive",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
