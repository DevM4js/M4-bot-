// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["{alvo}, quem é essa pessoa que você tava conversando? Tô de olho 👀😤","Ciúme ativado: {alvo} é só meu/minha, tá avisado grupo! 🚩💛","{autor} ficou com ciúme de {alvo}… mas é ciúme fofo, juro 🥺","{alvo}, pode conversar com todo mundo, mas o coração é meu, né? 💘😏","Alguém falou com {alvo} e {autor} já levantou a sobrancelha 🤨","Ciúme nível: querendo colocar {alvo} num potinho pra ninguém pegar 🫙💛"];
module.exports={name:"ciume",aliases:[],description:"Demonstra ciúme de brincadeira por alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'😤 *CIÚME*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$ciume @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😤 *CIÚME*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
