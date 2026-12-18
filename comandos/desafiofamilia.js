// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Cada um conta sua lembrança favorita em família","20 minutos","⭐"],["Preparem uma refeição juntos, cada um com uma tarefa","1 hora","⭐⭐"],["Joguem um jogo de tabuleiro ou cartas sem celular na mesa","40 minutos","⭐"],["Olhem álbuns de fotos antigos e ouçam as histórias dos mais velhos","30 minutos","⭐"],["Façam uma noite de cinema em casa com pipoca e votação do filme","2 horas","⭐"],["Cada um escreve um desejo para a família e leem em voz alta","15 minutos","⭐"],["Plantem uma muda ou cuidem juntos de uma planta da casa","20 minutos","⭐⭐"],["Façam uma caminhada juntos pelo bairro","30 minutos","⭐"],["Cada um ensina uma receita ou truque de cozinha aos outros","40 minutos","⭐⭐"],["Montem uma cápsula do tempo com bilhetes para abrir daqui a 1 ano","20 minutos","⭐⭐"],["Desliguem as telas por 1 hora e conversem sobre o dia","1 hora","⭐⭐⭐"],["Façam um desenho coletivo: cada um desenha um pedaço no mesmo papel","20 minutos","⭐"]];
const TITULO="DESAFIO FAMÍLIA";
const EMOJI="👨‍👩‍👧‍👦";
const COMANDO="desafiofamilia";
const estado=new Map();
module.exports={name:'desafiofamilia',aliases:[],description:"Desafios para fazer em família",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);const d=DADOS[i];
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n🎯 *Desafio:* '+d[0]+'\n⏱️ *Tempo:* '+d[1]+'\n⭐ *Dificuldade:* '+d[2]+'\n━━━━━━━━━━━━━━━\n💪 Cumpram e contem aqui no grupo como foi!\n🔁 Outro desafio: *$'+COMANDO+'*');
} };
