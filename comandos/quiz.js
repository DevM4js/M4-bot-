// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas = [
 { q:'Qual e a capital do Brasil?', op:['A) Sao Paulo','B) Brasilia','C) Rio de Janeiro','D) Salvador'], r:'B' },
 { q:'Quanto e 7 x 8?', op:['A) 54','B) 48','C) 56','D) 64'], r:'C' },
 { q:'Qual e o maior planeta do sistema solar?', op:['A) Marte','B) Saturno','C) Jupiter','D) Netuno'], r:'C' },
 { q:'Quem escreveu Dom Casmurro?', op:['A) Machado de Assis','B) Jose de Alencar','C) Clarice Lispector','D) Jorge Amado'], r:'A' },
 { q:'Qual e a cor do ceu em um dia claro?', op:['A) Verde','B) Vermelho','C) Azul','D) Amarelo'], r:'C' },
 { q:'Quantos dias tem um ano bissexto?', op:['A) 365','B) 366','C) 364','D) 360'], r:'B' },
 { q:'Qual animal e conhecido como rei da selva?', op:['A) Tigre','B) Elefante','C) Leao','D) Lobo'], r:'C' },
 { q:'Qual e o idioma oficial do Brasil?', op:['A) Espanhol','B) Portugues','C) Ingles','D) Frances'], r:'B' },
 { q:'Quanto e 15 + 27?', op:['A) 42','B) 40','C) 43','D) 41'], r:'A' },
 { q:'Qual e o simbolo quimico da agua?', op:['A) CO2','B) O2','C) H2O','D) NaCl'], r:'C' },
];
const ativo = {};
module.exports={name:'quiz',aliases:['perguntas','trivia'],description:'Quiz de perguntas e respostas',
 async run(sock,msg,args){
   const jid=msg.key.remoteJid;
   const palpite=(args[0]||'').toUpperCase();
   if(ativo[jid] && ['A','B','C','D'].includes(palpite)){
     const atual=ativo[jid]; delete ativo[jid];
     if(palpite===atual.r){ await responder(sock,jid,msg,`✅ Acertou! A resposta era ${atual.r}. Parabens, ${msg.pushName||'jogador'}!`); }
     else { await responder(sock,jid,msg,`❌ Errou! A resposta certa era ${atual.r}. Manda $quiz pra tentar outra.`); }
     return;
   }
   const p=perguntas[Math.floor(Math.random()*perguntas.length)];
   ativo[jid]=p;
   await responder(sock,jid,msg,`🧠 *QUIZ M4 BOT*\n\n${p.q}\n\n${p.op.join('\n')}\n\nResponda com: $quiz A, $quiz B, $quiz C ou $quiz D`);
 } };
