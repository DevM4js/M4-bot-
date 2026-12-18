// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { resolverAlvo } = require('../utils/mencao');
const ITENS=["{alvo}, você não é Wi-Fi, mas eu sinto uma conexão forte aqui 📶😏","Seu pai é padeiro, {alvo}? Porque você é um sonho 🍩💛","{alvo}, você acredita em amor à primeira vista ou passo de novo? 👀💘","Você não é GPS, {alvo}, mas me perdi no seu sorriso 🗺️😍","{alvo}, chama de tabela periódica e me deixa ser seu elemento favorito 🧪😏","Se beleza fosse tempo, {alvo}, você seria a eternidade ⏳💛","{alvo}, você é o motivo do meu celular descarregar de tanto conversar 📱💘"];
module.exports={name:"xaveco",aliases:[],description:"Manda um xaveco caprichado pra alguém",
 async run(sock,msg,args){
  const autor=msg.pushName||'Alguém';
  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){
    await sock.sendMessage(msg.key.remoteJid,{text:'😏 *XAVECO*\n━━━━━━━━━━━━━━━\nMarca alguém pra usar esse comando!\nExemplo: *$xaveco @pessoa* 💛'},{quoted:msg});
    return;
  }
  const frase=ITENS[Math.floor(Math.random()*ITENS.length)]
    .split('{autor}').join(autor).split('{alvo}').join(alvoInfo.texto);
  const texto='😏 *XAVECO*\n━━━━━━━━━━━━━━━\n'+frase;
  await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
