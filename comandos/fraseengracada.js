// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Eu não sou preguiçoso, estou em modo de economia de energia 🔋😂","Minha dieta começa amanhã… desde 2019 🍕🤣","Se dinheiro não traz felicidade, me dá o seu que eu sofro por você 💸😂","Acordar cedo é meu esporte radical favorito: nunca pratico 😴","Eu sou fitness: fit nessa calça não entra mais 👖🤣","Relacionamento sério com a minha cama: a gente nunca se separa 🛏️💛","Não sou baixo, sou concentrado em altura 📏😂","Minha conta bancária e eu temos algo em comum: estamos vazios 🏦🤣"];
module.exports={name:"fraseengracada",aliases:[],description:"Frase engraçada pra animar o grupo",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😂 *FRASE ENGRAÇADA*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
