// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas = [{"q": "Qual e a capital da Franca?", "op": ["A) Londres", "B) Paris", "C) Roma", "D) Madri"], "r": "B"}, {"q": "Qual e o maior pais do mundo em territorio?", "op": ["A) China", "B) EUA", "C) Russia", "D) Canada"], "r": "C"}, {"q": "Qual e o maior rio do mundo em volume de agua?", "op": ["A) Nilo", "B) Amazonas", "C) Mississipi", "D) Yangtze"], "r": "B"}, {"q": "Qual e a capital do Japao?", "op": ["A) Pequim", "B) Seul", "C) Toquio", "D) Bangkok"], "r": "C"}, {"q": "Qual e o maior deserto quente do mundo?", "op": ["A) Atacama", "B) Gobi", "C) Saara", "D) Kalahari"], "r": "C"}, {"q": "Qual e a capital da Australia?", "op": ["A) Sydney", "B) Melbourne", "C) Camberra", "D) Perth"], "r": "C"}, {"q": "Em qual continente fica o Egito?", "op": ["A) Asia", "B) Europa", "C) Africa", "D) Oceania"], "r": "C"}, {"q": "Qual e o oceano que banha o Brasil?", "op": ["A) Pacifico", "B) Atlantico", "C) Indico", "D) Artico"], "r": "B"}, {"q": "Qual e a capital da Argentina?", "op": ["A) Santiago", "B) Lima", "C) Buenos Aires", "D) Montevideu"], "r": "C"}, {"q": "Qual e o pais com mais habitantes do mundo?", "op": ["A) EUA", "B) India", "C) China", "D) Indonesia"], "r": "B"}];
const ativo = {};
module.exports={name:'quizgeografia',aliases:["quiz-geografia", "quizgeo"],description:'Quiz de Geografia',
 async run(sock,msg,args){
   const jid=msg.key.remoteJid;
   const palpite=(args[0]||'').toUpperCase();
   if(ativo[jid] && ['A','B','C','D'].includes(palpite)){
     const atual=ativo[jid]; delete ativo[jid];
     if(palpite===atual.r){ await responder(sock,jid,msg,`✅ Acertou! A resposta era ${atual.r}. Parabens, ${msg.pushName||'jogador'}!`); }
     else { await responder(sock,jid,msg,`❌ Errou! A resposta certa era ${atual.r}. Manda ${require('../config').prefix}quizgeografia pra tentar outra.`); }
     return;
   }
   const p=perguntas[Math.floor(Math.random()*perguntas.length)];
   ativo[jid]=p;
   await responder(sock,jid,msg,`🌍 *QUIZ GEOGRAFIA*\n\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: ${require('../config').prefix}quizgeografia A, B, C ou D`);
 } };
