// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Quem conhece os outros é sábio; quem conhece a si mesmo é iluminado. 🧠✨","A vida é o que acontece enquanto fazemos outros planos. 🌿","Não é a força, mas a constância que vence. 💪","O tempo cura quase tudo; dê tempo ao tempo. ⏳","Seja a mudança que você quer ver no mundo. 🌍💛","A felicidade não é um destino, é o caminho. 🚶✨","Quem tem um porquê enfrenta qualquer como. 🔥","A simplicidade é o último grau da sofisticação. 🍃"];
module.exports={name:"frasefilosofica",aliases:[],description:"Frase filosófica pra refletir",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🧠 *FRASE FILOSÓFICA*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
