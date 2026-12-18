// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é a maior ave do mundo?", "op": ["A) avestruz", "B) ema", "C) pinguim-imperador", "D) condor"], "r": "A", "exp": "Avestruz chega a 2,7 m."}, {"q": "Qual ave não voa e nada no gelo?", "op": ["A) gaivota", "B) pinguim", "C) coruja", "D) pombo"], "r": "B", "exp": "Pinguim é nadador."}, {"q": "A coruja enxerga muito bem:", "op": ["A) debaixo d'água", "B) no escuro total sem olhos", "C) à noite", "D) só de dia"], "r": "C", "exp": "Visão noturna excelente."}, {"q": "Qual ave brasileira tem bico enorme e colorido?", "op": ["A) sabiá", "B) bem-te-vi", "C) andorinha", "D) tucano"], "r": "D", "exp": "Tucano-toco."}, {"q": "O beija-flor se alimenta principalmente de:", "op": ["A) néctar", "B) peixes", "C) sementes grandes", "D) insetos grandes"], "r": "A", "exp": "Néctar das flores."}, {"q": "Qual ave põe ovos e o macho choca (na Antártida)?", "op": ["A) galinha", "B) pinguim-imperador", "C) pato", "D) cisne"], "r": "B", "exp": "Macho incuba no inverno."}, {"q": "A águia é uma ave:", "op": ["A) aquática", "B) corredora", "C) de rapina", "D) noturna apenas"], "r": "C", "exp": "Caça com garras e bico."}, {"q": "Qual ave imita sons e fala?", "op": ["A) pomba", "B) galo", "C) pato", "D) papagaio"], "r": "D", "exp": "Papagaios imitam voz."}, {"q": "O flamingo é rosa por causa de:", "op": ["A) alimentação com carotenoides", "B) tinta", "C) sol", "D) idade apenas"], "r": "A", "exp": "Algas e crustáceos."}, {"q": "Qual ave voa para trás?", "op": ["A) águia", "B) beija-flor", "C) corvo", "D) gaivota"], "r": "B", "exp": "Única que voa de ré."}, {"q": "A ema é uma ave típica de:", "op": ["A) África", "B) Austrália apenas", "C) América do Sul", "D) Ártico"], "r": "C", "exp": "Cerrado e pampas."}, {"q": "Ovos de galinha chocam em cerca de:", "op": ["A) 7 dias", "B) 40 dias", "C) 60 dias", "D) 21 dias"], "r": "D", "exp": "Três semanas."}];
const ativo={}; const ultimo={};
module.exports={name:'quizaves',aliases:[],description:'Quiz Aves — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizaves* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🐦 *QUIZ AVES*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizaves A* (ou B, C, D)');
 }};
