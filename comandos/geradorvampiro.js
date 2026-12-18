// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Conde Vladmir Noite", "Lady Carmilla Sangue", "Drácula Neto", "Baronesa Lilith", "Lord Alucard", "Condessa Morrigan", "Príncipe Noturno"];
const TITULOS=["o Senhor do Castelo", "o Eterno", "o Terror da Transilvânia", "o Aristocrata da Noite"];
const PODERES=["virar morcego", "hipnotizar com o olhar", "força de 10 homens", "não envelhecer nunca", "controlar lobos e névoa"];
const FRAQUEZAS=["luz do sol", "alho (e bafo de alho)", "estaca no coração", "não entra sem convite", "espelhos denunciam ele"];
const ITENS=["capa de veludo preto", "taça de cristal ancestral", "anel com rubi de sangue", "caixão king-size"];
const FRASES=["Eu nunca bebo... vinho.", "A noite é uma criança. Eterna.", "Boa noite. Para sempre."];
const EXTRAS=["Transilvânia", "colina sombria", "cidade esquecida", "floresta de pinheiros", "penhasco sobre o mar"];
module.exports={name:"geradorvampiro",aliases:["vampiro"],description:"Gera um vampiro aristocrata",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🧛 *VAMPIRO*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🏰 *Castelo em*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
