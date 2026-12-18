// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["Estude 25 minutos sem olhar o celular (técnica Pomodoro)","25 minutos","⭐⭐"],["Explique em voz alta um assunto que estudou, como se ensinasse alguém","10 minutos","⭐⭐"],["Faça um resumo de uma página com suas próprias palavras","20 minutos","⭐⭐"],["Resolva 10 exercícios da matéria mais difícil para você","30 minutos","⭐⭐⭐"],["Leia 10 páginas de um livro sem interrupções","20 minutos","⭐"],["Crie 10 flashcards de perguntas e respostas do conteúdo","20 minutos","⭐⭐"],["Revise as anotações da semana e marque o que ainda não entendeu","20 minutos","⭐"],["Ensine um colega ou familiar algo que você aprendeu hoje","15 minutos","⭐⭐"],["Faça uma lista de metas de estudo para a semana e fixe na parede","10 minutos","⭐"],["Estude em um lugar novo, longe da cama e do sofá","30 minutos","⭐⭐"],["Grave um áudio resumindo a matéria e ouça depois","10 minutos","⭐"],["Revise o conteúdo de ontem antes de começar o novo","15 minutos","⭐"]];
const TITULO="DESAFIO ESTUDO";
const EMOJI="📚";
const COMANDO="desafioestudo";
const estado=new Map();
module.exports={name:'desafioestudo',aliases:[],description:"Desafios de estudo e foco",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid;let i;
 do{i=Math.floor(Math.random()*DADOS.length);}while(DADOS.length>1&&estado.get(jid)===i);
 estado.set(jid,i);const d=DADOS[i];
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n━━━━━━━━━━━━━━━\n🎯 *Desafio:* '+d[0]+'\n⏱️ *Tempo:* '+d[1]+'\n⭐ *Dificuldade:* '+d[2]+'\n━━━━━━━━━━━━━━━\n💪 Cumpram e contem aqui no grupo como foi!\n🔁 Outro desafio: *$'+COMANDO+'*');
} };
