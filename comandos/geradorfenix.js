// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Fawkes Chama Eterna", "Aurora Cinzas", "Ignis Renascida", "Sol Nascente", "Brasa Viva", "Eternia", "Pyra do Amanhecer"];
const TITULOS=["a Que Nunca Morre", "Guardiã do Sol", "a Primeira Chama", "Símbolo do Recomeço"];
const PODERES=["renascer das próprias cinzas", "lágrimas que curam", "plumas de fogo vivo", "voar até o sol"];
const FRAQUEZAS=["a cada 500 anos vira cinza (inconveniente)", "medo de chuva forte", "coleciona coisas brilhantes"];
const ITENS=["ninho de canela e mirra", "pena dourada de sorte", "olhos de brasa"];
const FRASES=["Das cinzas, eu renasço.", "Toda queda é um recomeço.", "O fogo é meu lar."];
const EXTRAS=["3º", "7º", "12º", "perdeu a conta", "1º (ainda jovem)"];
module.exports={name:"geradorfenix",aliases:["fenix"],description:"Gera uma fênix renascida",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🔥 *FÊNIX*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🌅 *Renascimento nº*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
