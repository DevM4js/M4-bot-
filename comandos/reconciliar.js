// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["{alvo}, brigar com você não vale a pena. Me desculpa? Bora fazer as pazes 🕊️💛","Saudade de conversar com você, {alvo}. Esquece a briga e volta? 🥺","{alvo}, eu prefiro ter você por perto do que ter razão. Paz? 🤝💛","Desculpa pelo que eu disse, {alvo}. Você é importante demais pra perder por besteira. 🙏","Bandeira branca, {alvo}! 🏳️ Bora recomeçar do zero, com carinho.","{alvo}, a vida é curta demais pra ficar de mal. Me perdoa? 💛"];
module.exports={name:"reconciliar",aliases:[],description:"Faz as pazes com alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'🕊️ *RECONCILIAÇÃO*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$reconciliar @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='🕊️ *RECONCILIAÇÃO*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
