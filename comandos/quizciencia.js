// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas = [{"q": "Qual e o simbolo quimico da agua?", "op": ["A) CO2", "B) O2", "C) H2O", "D) NaCl"], "r": "C"}, {"q": "Qual planeta e conhecido como Planeta Vermelho?", "op": ["A) Venus", "B) Marte", "C) Jupiter", "D) Saturno"], "r": "B"}, {"q": "Quantos ossos tem o corpo humano adulto?", "op": ["A) 106", "B) 206", "C) 306", "D) 156"], "r": "B"}, {"q": "Qual e a forca que atrai os objetos para a Terra?", "op": ["A) Magnetismo", "B) Gravidade", "C) Friccao", "D) Inercia"], "r": "B"}, {"q": "Qual orgao bombeia o sangue no corpo?", "op": ["A) Pulmao", "B) Figado", "C) Coracao", "D) Rim"], "r": "C"}, {"q": "Qual e o gas que as plantas absorvem?", "op": ["A) Oxigenio", "B) Nitrogenio", "C) Dioxido de carbono", "D) Hidrogenio"], "r": "C"}, {"q": "Qual e a unidade de medida da forca?", "op": ["A) Watt", "B) Joule", "C) Newton", "D) Volt"], "r": "C"}, {"q": "Quantos estados tem a materia mais conhecida?", "op": ["A) 2", "B) 3", "C) 4", "D) 5"], "r": "B"}, {"q": "Qual animal e o maior mamifero do mundo?", "op": ["A) Elefante", "B) Girafa", "C) Baleia-azul", "D) Tubarao-baleia"], "r": "C"}, {"q": "Qual e a velocidade da luz no vacuo?", "op": ["A) 300 mil km/s", "B) 150 mil km/s", "C) 30 mil km/s", "D) 3 mil km/s"], "r": "A"}];
const ativo = {};
module.exports={name:'quizciencia',aliases:["quiz-ciencia", "quizciencias"],description:'Quiz de Ciencias',
 async run(sock,msg,args){
   const jid=msg.key.remoteJid;
   const palpite=(args[0]||'').toUpperCase();
   if(ativo[jid] && ['A','B','C','D'].includes(palpite)){
     const atual=ativo[jid]; delete ativo[jid];
     if(palpite===atual.r){ await responder(sock,jid,msg,`✅ Acertou! A resposta era ${atual.r}. Parabens, ${msg.pushName||'jogador'}!`); }
     else { await responder(sock,jid,msg,`❌ Errou! A resposta certa era ${atual.r}. Manda ${require('../config').prefix}quizciencia pra tentar outra.`); }
     return;
   }
   const p=perguntas[Math.floor(Math.random()*perguntas.length)];
   ativo[jid]=p;
   await responder(sock,jid,msg,`🔬 *QUIZ CIENCIAS*\n\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: ${require('../config').prefix}quizciencia A, B, C ou D`);
 } };
