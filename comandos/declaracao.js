// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["{alvo}, eu te amo do jeito mais simples e mais verdadeiro: todo dia, sem esforço. 💘","Se amar você é erro, {alvo}, eu quero errar pro resto da vida. 💛","{alvo}, você é meu lugar favorito no mundo inteiro. 🌍💘","Entre bilhões de pessoas, meu coração escolheu você, {alvo}. E escolheria de novo. ✨","{alvo}, seu nome é a minha oração respondida. Te amo! 🙏💛","Não sei o futuro, {alvo}, mas sei que quero você nele. 💘"];
module.exports={name:"declaracao",aliases:[],description:"Declara seu amor por alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'💘 *DECLARAÇÃO*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$declaracao @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💘 *DECLARAÇÃO*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
