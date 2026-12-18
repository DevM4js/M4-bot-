// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const barra=v=>'█'.repeat(Math.round(v/10))+'░'.repeat(10-Math.round(v/10))+' '+v+'/100';
const stat=()=>30+Math.floor(Math.random()*71);

const NOMES=["Capitão Aurora", "Valquíria Neon", "Homem-Trovão", "Luna Prisma", "Falcão de Aço", "Guardiã Esmeralda", "Sr. Eclipse", "Tempestade Rubra", "Sentinela Ômega", "Mulher-Cometa"];
const TITULOS=["o Protetor da Cidade", "a Última Esperança", "o Punho da Justiça", "a Luz na Escuridão", "o Escudo dos Inocentes"];
const PODERES=["voar a Mach 2", "controlar a luz e criar escudos", "superforça de 50 toneladas", "ficar invisível por 1 minuto", "controlar o clima", "curar ferimentos com o toque", "ler mentes a 10 metros", "teletransporte de curta distância"];
const FRAQUEZAS=["kryptonita emocional: não resiste a um pedido de criança", "precisa recarregar ao sol", "medo de altura (irônico, né?)", "não consegue mentir", "perde os poderes na lua cheia", "coração mole demais"];
const ITENS=["capa que nunca rasga", "cinto de utilidades infinito", "máscara com visão noturna", "botas a jato", "escudo de vibranium genérico"];
const FRASES=["Com grandes poderes vêm grandes boletos.", "A justiça não tira folga.", "Hoje não, vilão. Hoje não.", "Eu sou a noite... quer dizer, o dia!"];
const EXTRAS=["São Paulo", "Rio de Janeiro", "Salvador", "Fortaleza", "Belo Horizonte", "Curitiba", "Manaus", "Recife"];
module.exports={name:"geradorheroi",aliases:["heroi"],description:"Gera um herói com nome, poder e fraqueza",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const nome=pick(NOMES), titulo=pick(TITULOS);
 await responder(sock,jid,msg,`🦸 *HERÓI*\n━━━━━━━━━━━━━━━\n🏷️ *Nome:* ${nome}\n👑 *Título:* ${titulo}\n⚡ *Poder:* ${pick(PODERES)}\n💔 *Fraqueza:* ${pick(FRAQUEZAS)}\n🎒 *Item:* ${pick(ITENS)}\n🏙️ *Cidade que protege*: ${pick(EXTRAS)}\n\n📊 *Atributos*\n💪 Força: ${barra(stat())}\n🧠 Inteligência: ${barra(stat())}\n🍀 Sorte: ${barra(stat())}\n\n💬 _"${pick(FRASES)}"_\n\n🎲 Roda de novo pra gerar outro!`);
 } };
