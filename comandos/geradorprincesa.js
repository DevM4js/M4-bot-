// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Princesa Aurora Lume", "Princesa Serena do Lago", "Princesa Íris Floral", "Princesa Valentina Real", "Princesa Luna Cristal", "Princesa Aurora Boreal", "Princesa Estela Mar", "Princesa Violeta Real"];
const TITULOS=["do Reino das Flores", "Guardiã do Castelo de Cristal", "do Vale Encantado", "Herdeira da Coroa de Ouro", "do Reino do Arco-Íris"];
const PODERES=["falar com os animais", "fazer flores nascerem onde pisa", "cantar e acalmar qualquer fera", "transformar lágrimas em pérolas", "domar dragões com carinho"];
const FRAQUEZAS=["fuso de roca (clássico!)", "maçãs envenenadas", "acorda tarde todo dia", "coração bom demais, confia em todo mundo"];
const ITENS=["varinha de condão herdada", "coroa de flores eternas", "sapatinho de cristal reserva", "espelho mágico fofoqueiro"];
const FRASES=["Um dia meu príncipe... ou eu mesma resolvo!", "Bondade é a maior magia.", "Que comece o baile!"];
const EXTRAS=["Reino das Nuvens", "Vale das Fadas", "Ilha do Amanhecer", "Montanhas de Cristal", "Floresta Encantada"];
module.exports={name:"geradorprincesa",aliases:["princesa"],description:"Gera uma princesa de conto de fadas",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`👸 *PRINCESA*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🏰 *Reino*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
