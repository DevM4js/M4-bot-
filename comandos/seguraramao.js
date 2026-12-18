// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} segurou a mão de {alvo} e não soltou mais 🤝💛","De mãos dadas! {autor} e {alvo} oficialmente fofos 🥰","{autor} pegou na mão de {alvo}. O ship tá vivo! 🚢","Segurar a mão é o novo pedido de namoro, né {alvo}? 😏"];
const SOLO=["{autor} segurou a própria mão. Autossuficiência é tudo 😂","{autor} estendeu a mão esperando alguém segurar 🤝"];
module.exports={name:"seguraramao",aliases:[],description:"Segura a mão de alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🤝 *SEGURAR A MÃO*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"handhold",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
