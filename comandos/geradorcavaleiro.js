// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Sir Arthur Valente", "Dame Brienne Aço", "Sir Lancelot do Lago", "Sir Gawain Sol", "Dama Joana Escudo", "Sir Percival Puro", "Sir Roland Trombeta"];
const TITULOS=["Defensor do Reino", "o Que Nunca Recua", "Campeão do Torneio", "Guardião da Rainha"];
const PODERES=["espada que corta pedra", "armadura impenetrável", "coragem inabalável", "montaria mais rápida do reino"];
const FRAQUEZAS=["código de honra rígido", "armadura pesa 30 kg (subir escada é o inferno)", "não sabe nadar de armadura", "coração mole por donzelas em perigo"];
const ITENS=["espada lendária", "escudo com brasão da família", "cavalo chamado Relâmpago", "capa vermelha dramática"];
const FRASES=["Pela honra e pela glória!", "Um cavaleiro nunca foge.", "Avante!"];
const EXTRAS=["Relâmpago", "Tempestade", "Sombra", "Trovão", "Pé de Vento"];
module.exports={name:"geradorcavaleiro",aliases:["cavaleiro"],description:"Gera um cavaleiro medieval",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`⚔️ *CAVALEIRO*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🐴 *Cavalo*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
