// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["{alvo}, desde que você entrou na minha vida, tudo ficou mais bonito. Quer namorar comigo? 💍💛","{alvo}, eu tentei ser só seu amigo(a), mas meu coração não deixou. Namora comigo? 🥺💘","Prometo te fazer rir todo dia, dividir meu lanche e te dar o último pedaço de pizza. {alvo}, quer namorar comigo? 🍕💛","{alvo}, você é a notificação que eu mais gosto de receber. Quer ser meu namorado(a)? 📱💘","Não tenho castelo nem cavalo branco, mas tenho coração sincero. {alvo}, aceita namorar comigo? 🏰💛","{alvo}, meu plano era só conversar… aí você sorriu. Quer namorar comigo? 😍"];
module.exports={name:"pedido",aliases:[],description:"Pede alguém em namoro de um jeito fofo",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'💍 *PEDIDO DE NAMORO*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$pedido @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💍 *PEDIDO DE NAMORO*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
