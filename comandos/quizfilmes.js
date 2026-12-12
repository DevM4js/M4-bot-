// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas = [{"q": "Qual filme tem o personagem Darth Vader?", "op": ["A) Star Trek", "B) Star Wars", "C) Avatar", "D) Matrix"], "r": "B"}, {"q": "Quem e o heroi de Homem-Aranha?", "op": ["A) Bruce Wayne", "B) Clark Kent", "C) Peter Parker", "D) Tony Stark"], "r": "C"}, {"q": "Qual filme tem um tubarao gigante chamado Bruce?", "op": ["A) Procurando Nemo", "B) Tubarao", "C) Moana", "D) Aquaman"], "r": "B"}, {"q": "Qual animacao tem a Elsa e a Anna?", "op": ["A) Moana", "B) Frozen", "C) Enrolados", "D) Valente"], "r": "B"}, {"q": "Qual filme tem o navio Titanic?", "op": ["A) Titanic", "B) Avatar", "C) Piratas do Caribe", "D) Jurassic Park"], "r": "A"}, {"q": "Quem interpreta o Homem de Ferro?", "op": ["A) Chris Evans", "B) Robert Downey Jr.", "C) Mark Ruffalo", "D) Chris Hemsworth"], "r": "B"}, {"q": "Qual filme tem dinossauros em um parque?", "op": ["A) King Kong", "B) Jurassic Park", "C) Godzilla", "D) Avatar"], "r": "B"}, {"q": "Qual e o nome do mago de Harry Potter?", "op": ["A) Harry Potter", "B) Ron Weasley", "C) Dumbledore", "D) Hagrid"], "r": "A"}, {"q": "Qual animacao tem um peixe chamado Nemo?", "op": ["A) Procurando Nemo", "B) Up", "C) Toy Story", "D) Carros"], "r": "A"}, {"q": "Qual filme tem o personagem Jack Sparrow?", "op": ["A) Piratas do Caribe", "B) Senhor dos Aneis", "C) Avatar", "D) Matrix"], "r": "A"}];
const ativo = {};
module.exports={name:'quizfilmes',aliases:["quiz-filme", "quizfilme"],description:'Quiz de Filmes',
 async run(sock,msg,args){
   const jid=msg.key.remoteJid;
   const palpite=(args[0]||'').toUpperCase();
   if(ativo[jid] && ['A','B','C','D'].includes(palpite)){
     const atual=ativo[jid]; delete ativo[jid];
     if(palpite===atual.r){ await responder(sock,jid,msg,`✅ Acertou! A resposta era ${atual.r}. Parabens, ${msg.pushName||'jogador'}!`); }
     else { await responder(sock,jid,msg,`❌ Errou! A resposta certa era ${atual.r}. Manda ${require('../config').prefix}quizfilmes pra tentar outra.`); }
     return;
   }
   const p=perguntas[Math.floor(Math.random()*perguntas.length)];
   ativo[jid]=p;
   await responder(sock,jid,msg,`🎬 *QUIZ FILMES*\n\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: ${require('../config').prefix}quizfilmes A, B, C ou D`);
 } };
