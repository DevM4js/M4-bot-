// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["R.O.B.O.", "Unidade M4-X", "Androide Zeca", "Cíber Lata", "Protocolo Aurora", "Mecha Bolinha", "T.I.N.A."];
const TITULOS=["o Último da Linha de Montagem", "Guardião da Humanidade", "o Que Aprendeu a Sentir", "Assistente Pessoal Supremo"];
const PODERES=["processar 1 trilhão de cálculos/segundo", "braço que vira qualquer ferramenta", "nunca dorme", "aprender qualquer idioma em 3 segundos", "laser nos olhos (modo festa)"];
const FRAQUEZAS=["bateria acaba na pior hora", "água enferruja", "não entende piada", "atualização de sistema no meio da missão"];
const ITENS=["antena com luzinha", "rodinhas todo-terreno", "compartimento secreto de lanche"];
const FRASES=["BIP BOP. Olá, humano.", "Erro 404: sentimentos não encontrados... ou foram?", "Eu voltarei. Pra carregar."];
const EXTRAS=["24 horas", "1 semana", "até o próximo eclipse", "depende do Wi-Fi", "eternamente (solar)"];
module.exports={name:"geradorrobo",aliases:["robo"],description:"Gera um robô do futuro",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🤖 *ROBÔ*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🔋 *Bateria dura*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
