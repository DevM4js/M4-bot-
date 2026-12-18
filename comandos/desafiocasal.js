// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Cada um diz 3 coisas que admira no outro, olhando nos olhos","5 minutos","⭐"],["Cozinhem juntos uma receita nova, mesmo que simples","1 hora","⭐⭐"],["Revejam fotos antigas de vocês e contem a história de cada uma","20 minutos","⭐"],["Façam uma playlist um para o outro com 5 músicas que lembram o casal","15 minutos","⭐"],["Escrevam um bilhete carinhoso e escondam para o outro achar","10 minutos","⭐"],["Dancem uma música lenta na sala, sem celular por perto","5 minutos","⭐"],["Cada um tenta adivinhar a comida, filme e música favoritos do outro","10 minutos","⭐⭐"],["Planejem juntos um passeio barato para o próximo fim de semana","15 minutos","⭐"],["Façam um piquenique em casa, no chão da sala mesmo","40 minutos","⭐⭐"],["Contem um para o outro um sonho que ainda querem realizar juntos","15 minutos","⭐"],["Troquem de papel por 1 hora: cada um faz as tarefas do outro","1 hora","⭐⭐⭐"],["Tirem uma foto nova de vocês dois e coloquem de papel de parede","5 minutos","⭐"]];
const TITULO="DESAFIO CASAL";
const EMOJI="💑";
const COMANDO="desafiocasal";
const estado=new Map();
module.exports={name:'desafiocasal',aliases:[],description:"Desafios divertidos para casais",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);const d=DADOS[i];
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n🎯 *Desafio:* '+d[0]+'\n⏱️ *Tempo:* '+d[1]+'\n⭐ *Dificuldade:* '+d[2]+'\n━━━━━━━━━━━━━━━\n💪 Cumpram e contem aqui no grupo como foi!\n🔁 Outro desafio: *$'+COMANDO+'*');
} };
