// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas = [{"q": "Qual e o protagonista de Naruto?", "op": ["A) Sasuke", "B) Naruto Uzumaki", "C) Kakashi", "D) Sakura"], "r": "B"}, {"q": "Qual e o nome do pirata de chapeu de palha em One Piece?", "op": ["A) Zoro", "B) Luffy", "C) Sanji", "D) Usopp"], "r": "B"}, {"q": "Em Dragon Ball, quem e o protagonista?", "op": ["A) Vegeta", "B) Piccolo", "C) Goku", "D) Gohan"], "r": "C"}, {"q": "Qual anime tem o caderno da morte?", "op": ["A) Death Note", "B) Attack on Titan", "C) Demon Slayer", "D) Jujutsu Kaisen"], "r": "A"}, {"q": "Em Attack on Titan, quem e o protagonista?", "op": ["A) Mikasa", "B) Armin", "C) Levi", "D) Eren Yeager"], "r": "D"}, {"q": "Qual e a respiracao de Tanjiro em Demon Slayer?", "op": ["A) Respiracao do Fogo", "B) Respiracao da Agua", "C) Respiracao do Trovao", "D) Respiracao da Lua"], "r": "B"}, {"q": "Em Pokemon, qual e o Pokemon do Ash?", "op": ["A) Charizard", "B) Pikachu", "C) Bulbasaur", "D) Squirtle"], "r": "B"}, {"q": "Qual anime tem o Luffy como capitao?", "op": ["A) Naruto", "B) One Piece", "C) Bleach", "D) Fairy Tail"], "r": "B"}, {"q": "Em Jujutsu Kaisen, quem e o professor de cabelo branco?", "op": ["A) Yuji", "B) Megumi", "C) Gojo Satoru", "D) Sukuna"], "r": "C"}, {"q": "Qual e o nome do protagonista de Death Note?", "op": ["A) L", "B) Light Yagami", "C) Ryuk", "D) Near"], "r": "B"}];
const ativo = {};
module.exports={name:'quizanime',aliases:["quiz-anime", "quizanimes"],description:'Quiz de Animes',
 async run(sock,msg,args){
   const jid=msg.key.remoteJid;
   const palpite=(args[0]||'').toUpperCase();
   if(ativo[jid] && ['A','B','C','D'].includes(palpite)){
     const atual=ativo[jid]; delete ativo[jid];
     if(palpite===atual.r){ await responder(sock,jid,msg,`✅ Acertou! A resposta era ${atual.r}. Parabens, ${msg.pushName||'jogador'}!`); }
     else { await responder(sock,jid,msg,`❌ Errou! A resposta certa era ${atual.r}. Manda ${require('../config').prefix}quizanime pra tentar outra.`); }
     return;
   }
   const p=perguntas[Math.floor(Math.random()*perguntas.length)];
   ativo[jid]=p;
   await responder(sock,jid,msg,`🍥 *QUIZ ANIMES*\n\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: ${require('../config').prefix}quizanime A, B, C ou D`);
 } };
