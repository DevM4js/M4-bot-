// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Ariel Maré Alta", "Serena Ondina", "Marina Coral", "Iara Rio Fundo", "Atlântida", "Pérola do Abismo", "Luna Maré Cheia"];
const TITULOS=["Princesa dos Sete Mares", "Guardiã do Recife", "a Voz do Oceano", "Filha de Netuno"];
const PODERES=["canto que hipnotiza marinheiros", "falar com peixes e baleias", "controlar marés pequenas", "nadar a 80 km/h"];
const FRAQUEZAS=["longe da água enfraquece", "curiosidade pelo mundo humano", "coleciona garfos achando que são tesouro"];
const ITENS=["pente de coral", "colar de pérolas verdadeiras", "concha que toca música", "espelho de madrepérola"];
const FRASES=["O mar é minha casa, o horizonte meu limite.", "Cuidado com meu canto, marinheiro.", "Parte desse mundo..."];
const EXTRAS=["recife de coral", "cidade submersa", "gruta de cristal", "fundo do rio Amazonas", "lagoa azul"];
module.exports={name:"geradorsereia",aliases:["sereia"],description:"Gera uma sereia dos mares",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🧜‍♀️ *SEREIA*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🐚 *Lar*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
