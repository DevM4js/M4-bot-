// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Tem gente que só lembra da gente quando precisa… 👀","Falar mal pelas costas é fácil, quero ver na frente 😏","Quem muito se ausenta, uma hora deixa de fazer falta 🚪","Não é indireta, é só uma verdade que serviu pra alguém 👀","Tem pessoa que confunde educação com falsidade, né? 🤨","Eu observo tudo em silêncio… e anoto 📝👀","Quem planta vento, colhe tempestade 🌪️","Melhor um amigo verdadeiro que dez de fachada 🎭"];
module.exports={name:"indireta",aliases:[],description:"Manda uma indireta afiada pro grupo",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='👀 *INDIRETA*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
