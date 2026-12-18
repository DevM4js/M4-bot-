// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["O crush secreto de {autor} é… {alvo}! 😍 Agora todo mundo sabe 👀","Coração de {autor} bate mais forte quando {alvo} manda mensagem 💓📱","{autor} tá de olho em {alvo} faz tempo, só faltava coragem 😳💘","Alerta de crush: {autor} + {alvo} = ship do grupo 🚢💛","{alvo}, você é o crush oficial de {autor}. Reage aí! 😍","Segredo revelado: {autor} sonha acordado(a) com {alvo} 💭💘"];
module.exports={name:"crush",aliases:[],description:"Revela (de brincadeira) seu crush do grupo",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'😍 *CRUSH*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$crush @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😍 *CRUSH*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
