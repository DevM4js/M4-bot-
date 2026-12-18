// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["Querido(a) {alvo}, escrevo pra dizer o que a boca trava pra falar: você é a melhor parte dos meus dias. 💌💛","{alvo}, se eu pudesse, guardava seu sorriso num potinho pra abrir nos dias tristes. Com carinho, {autor} 💌","Amor da minha vida, {alvo}: obrigado(a) por existir e por escolher ficar. Te amo hoje e sempre. 💛","{alvo}, cada mensagem sua é um abraço que chega pelo celular. Nunca some, tá? 💌📱","Querido(a) {alvo}, você transformou dias comuns em memórias boas. Sou grato(a) por você. ✨💛","{alvo}, prometo cuidar do seu coração como quem cuida de um tesouro. Assinado: {autor} 💌👑"];
module.exports={name:"cartinha",aliases:[],description:"Manda uma cartinha de amor pra alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'💌 *CARTINHA DE AMOR*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$cartinha @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='💌 *CARTINHA DE AMOR*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
