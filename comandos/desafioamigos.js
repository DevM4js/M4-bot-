// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Cada um conta uma história engraçada que nunca contou no grupo","15 minutos","⭐"],["Façam um concurso de imitação: quem imita melhor um famoso?","15 minutos","⭐⭐"],["Montem um ranking das 5 melhores músicas do ano, votando juntos","15 minutos","⭐"],["Cada um ensina algo novo aos outros em 2 minutos","10 minutos","⭐⭐"],["Joguem uma rodada de mímica com temas sorteados","20 minutos","⭐"],["Cada um mostra a foto mais antiga que tem no celular","10 minutos","⭐"],["Criem um nome e um slogan para o grupo de vocês","10 minutos","⭐"],["Façam um desafio de trava-línguas: quem fala mais rápido sem errar?","10 minutos","⭐⭐"],["Cada um indica um filme e vocês votam qual assistir juntos","15 minutos","⭐"],["Montem uma coreografia boba de 30 segundos e gravem","20 minutos","⭐⭐"],["Cada um diz um elogio sincero para cada amigo presente","10 minutos","⭐"],["Planejem uma saída juntos e já marquem a data no grupo","10 minutos","⭐"]];
const TITULO="DESAFIO AMIGOS";
const EMOJI="👯";
const COMANDO="desafioamigos";
const estado=new Map();
module.exports={name:'desafioamigos',aliases:[],description:"Desafios divertidos para fazer com amigos",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);const d=DADOS[i];
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n🎯 *Desafio:* '+d[0]+'\n⏱️ *Tempo:* '+d[1]+'\n⭐ *Dificuldade:* '+d[2]+'\n━━━━━━━━━━━━━━━\n💪 Cumpram e contem aqui no grupo como foi!\n🔁 Outro desafio: *$'+COMANDO+'*');
} };
