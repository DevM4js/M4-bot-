// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Zorg de Andrômeda", "Xylara-9", "Kptão Blip", "Zyx o Cinzento", "Nébula-7", "Gloop de Kepler", "Vex da Nebulosa"];
const TITULOS=["Embaixador Intergaláctico", "o Observador", "Explorador de Mundos", "o Que Veio em Paz (será?)"];
const PODERES=["telepatia", "nave com invisibilidade", "tecnologia 1.000 anos à frente", "levitar objetos", "mudar de forma"];
const FRAQUEZAS=["água da Terra dá alergia", "não entende sarcasmo humano", "viciado em açaí", "medo de cachorro"];
const ITENS=["disco voador modelo esporte", "tradutor universal", "sonda analítica (calma!)", "traje que muda de cor"];
const FRASES=["Levamos vocês ao nosso líder... brincadeira.", "Seu planeta é... interessante.", "Não contem pra Área 51."];
const EXTRAS=["Kepler-442b", "Zeta Reticuli", "Andrômeda Prime", "Planeta X", "Nebulosa do Caranguejo"];
module.exports={name:"geradoralien",aliases:["alien"],description:"Gera um alienígena visitante",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`👽 *ALIENÍGENA*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🛸 *Planeta natal*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
