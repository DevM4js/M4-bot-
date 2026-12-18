// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Arco-Íris", "Estrela Cadente", "Algodão-Doce", "Prisma", "Aurora", "Brilho Eterno", "Nuvem Rosa", "Cometa"];
const TITULOS=["Guardião da Floresta Mágica", "o Último de Sua Espécie", "Mensageiro das Fadas", "Protetor dos Sonhos"];
const PODERES=["chifre que cura qualquer doença", "galopar sobre arco-íris", "criar nuvens de algodão-doce", "brilhar no escuro", "purificar água com o toque"];
const FRAQUEZAS=["só aparece pra quem tem coração puro", "medo de trovão", "viciado em açúcar", "não resiste a um cafuné"];
const ITENS=["crina que muda de cor conforme o humor", "ferraduras de prata lunar", "sino mágico no pescoço"];
const FRASES=["Relincho de glitter!", "A magia está em quem acredita.", "Nunca subestime um cavalo com chifre."];
const EXTRAS=["rosa chiclete", "azul celeste", "roxo galáxia", "dourado solar", "verde menta", "arco-íris completo"];
module.exports={name:"geradorunicornio",aliases:["unicornio"],description:"Gera um unicórnio mágico",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🦄 *UNICÓRNIO*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🌈 *Cor da crina*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
