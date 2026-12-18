// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Faça 20 agachamentos sem parar","2 minutos","⭐⭐"],["Fique 1 minuto em prancha abdominal","1 minuto","⭐⭐⭐"],["Faça 15 flexões de braço (pode apoiar os joelhos)","2 minutos","⭐⭐"],["Suba e desça um degrau ou escada 30 vezes","3 minutos","⭐⭐"],["Faça 30 polichinelos","1 minuto","⭐"],["Fique equilibrado em um pé só, de olhos fechados","30 segundos por pé","⭐⭐"],["Faça 20 abdominais","2 minutos","⭐⭐"],["Caminhe rápido no lugar levantando bem os joelhos","2 minutos","⭐"],["Faça a posição da cadeira encostado na parede","45 segundos","⭐⭐⭐"],["Alongue pescoço, ombros, costas e pernas com calma","5 minutos","⭐"],["Faça 10 burpees no seu ritmo","3 minutos","⭐⭐⭐"],["Dance sua música favorita inteira sem parar de se mexer","3 a 4 minutos","⭐"]];
const TITULO="DESAFIO FITNESS";
const EMOJI="🏋️";
const COMANDO="desafiofitness";
const estado=new Map();
module.exports={name:'desafiofitness',aliases:[],description:"Desafios de exercício físico para fazer em casa",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);const d=DADOS[i];
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n🎯 *Desafio:* '+d[0]+'\n⏱️ *Tempo:* '+d[1]+'\n⭐ *Dificuldade:* '+d[2]+'\n━━━━━━━━━━━━━━━\n💪 Cumpram e contem aqui no grupo como foi!\n🔁 Outro desafio: *$'+COMANDO+'*');
} };
