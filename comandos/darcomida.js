// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
const COM_ALVO=["{autor} deu uma comidinha gostosa pra {alvo} 🍰","Abre a boca, {alvo}! {autor} preparou com carinho 🍜💛","{alvo} foi alimentado(a) por {autor}. Agora tá feliz 😋","{autor} cuidando de {alvo} do melhor jeito: com comida 🍕"];
const SOLO=["{autor} comeu sozinho mesmo, sem dividir 😋","{autor} ofereceu comida pro bot. Aceito! 🍰"];
module.exports={name:"darcomida",aliases:[],description:"Dá comida pra alguém (GIF)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const lista=alvoInfo.temAlvo?COM_ALVO:SOLO;
  const frase=lista[Math.floor(Math.random()*lista.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🍰 *DAR COMIDA*\n━━━━━━━━━━━━━━━\n'+frase;
  const ok=await enviarGifSfw(sock,msg,"feed",texto,alvoInfo.mentions);
  if(!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
