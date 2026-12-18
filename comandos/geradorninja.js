// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Kage Silencioso", "Hanzo Sombra", "Yuki Lâmina", "Ryujin Vento", "Sakura Mortal", "Kenji Noite", "Akira Fumaça"];
const TITULOS=["do Clã da Lua Crescente", "o Que Ninguém Viu", "Mestre das Sombras", "a Lâmina Invisível"];
const PODERES=["andar sobre a água", "sumir em bomba de fumaça", "escalar qualquer parede", "shuriken com mira perfeita", "ouvir um alfinete a 50 metros"];
const FRAQUEZAS=["honra acima de tudo", "não luta de dia (regra do clã)", "viciado em ramen", "joelho estala na hora errada"];
const ITENS=["katana herdada do mestre", "10 shurikens", "corda com gancho", "máscara reserva"];
const FRASES=["Você já perdeu. Só não sabe ainda.", "A sombra é minha casa.", "... (silêncio)"];
const EXTRAS=["Lua Crescente", "Dragão Oculto", "Flor de Cerejeira", "Vento do Norte", "Rio Silencioso"];
module.exports={name:"geradorninja",aliases:["ninja"],description:"Gera um ninja das sombras",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🥷 *NINJA*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🏯 *Clã*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
