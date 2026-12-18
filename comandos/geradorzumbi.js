// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Zé Cadáver", "Maria Morta-Viva", "Cérebro Lento", "Oscar Ossudo", "Rita Restos", "Tonho Túmulo", "Vera Vermes"];
const TITULOS=["o Primeiro Infectado", "o Terror do Shopping", "o Que Nunca Para", "o Caçador de Cérebros"];
const PODERES=["nunca cansa", "não sente dor", "mordida infecta em 1 hora", "força bruta absurda", "fareja cérebro a 100 metros"];
const FRAQUEZAS=["cérebro (o dele) é o ponto fraco", "lento que só", "fogo resolve", "não sabe abrir porta com maçaneta"];
const ITENS=["roupa rasgada fashion", "um olho pendurado", "sapato só (perdeu o outro)"];
const FRASES=["Cééérebroooos...", "Grruuuhhh...", "(sons de zumbi)"];
const EXTRAS=["de cientista", "de atleta", "de gamer", "de chef de cozinha", "qualquer um, tá com fome"];
module.exports={name:"geradorzumbi",aliases:["zumbi"],description:"Gera um zumbi do apocalipse",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🧟 *ZUMBI*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🧠 *Cérebro favorito*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
