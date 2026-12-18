// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Por que o livro de matemática se suicidou? Porque tinha muitos problemas 📚😂","O que o pato falou pra pata? \"Vem quá!\" 🦆🤣","Por que a vaca foi pro espaço? Pra ver a Via Láctea 🐄🚀","O que o tomate foi fazer no banco? Tirar extrato 🍅🏦","Por que o jacaré tirou o filho da escola? Porque ele réptil de ano 🐊😂","Qual é o contrário de volátil? Vem cá sobrinho 🤣","O que o zero falou pro oito? \"Que cinto maneiro!\" 0️⃣8️⃣","Por que o café foi preso? Porque ele era expresso demais ☕😂"];
module.exports={name:"trocadilho",aliases:[],description:"Trocadilho bobo pra fazer o grupo rir (ou chorar)",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🤡 *TROCADILHO*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
