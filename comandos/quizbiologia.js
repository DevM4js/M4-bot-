// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual organela produz energia na célula?", "op": ["A) mitocôndria", "B) núcleo", "C) ribossomo", "D) vacúolo"], "r": "A", "exp": "Mitocôndria faz respiração celular."}, {"q": "Plantas fazem fotossíntese usando:", "op": ["A) só oxigênio", "B) luz, água e CO₂", "C) só terra", "D) fogo"], "r": "B", "exp": "Produzem glicose e O₂."}, {"q": "O DNA guarda:", "op": ["A) só energia", "B) água", "C) informações genéticas", "D) gordura"], "r": "C", "exp": "É o material genético."}, {"q": "Qual animal é mamífero?", "op": ["A) tubarão", "B) pinguim", "C) sapo", "D) baleia"], "r": "D", "exp": "Baleia amamenta os filhotes."}, {"q": "O coração humano tem quantas cavidades?", "op": ["A) 4", "B) 2", "C) 3", "D) 5"], "r": "A", "exp": "2 átrios e 2 ventrículos."}, {"q": "Quem propôs a seleção natural?", "op": ["A) Lamarck apenas", "B) Darwin", "C) Mendel", "D) Pasteur"], "r": "B", "exp": "Charles Darwin, em 1859."}, {"q": "Qual é o maior órgão do corpo humano?", "op": ["A) fígado", "B) coração", "C) pele", "D) pulmão"], "r": "C", "exp": "A pele é o maior órgão."}, {"q": "Insetos têm quantas patas?", "op": ["A) 8", "B) 4", "C) 10", "D) 6"], "r": "D", "exp": "Insetos: 6 patas; aranhas: 8."}, {"q": "A clorofila dá às plantas a cor:", "op": ["A) verde", "B) azul", "C) vermelha", "D) amarela sempre"], "r": "A", "exp": "Clorofila é verde."}, {"q": "Qual célula carrega oxigênio no sangue?", "op": ["A) plaqueta", "B) glóbulo vermelho", "C) neurônio", "D) glóbulo branco"], "r": "B", "exp": "Hemácias levam O₂."}, {"q": "Fungo que faz pão crescer:", "op": ["A) alga", "B) bactéria do vinagre", "C) levedura", "D) musgo"], "r": "C", "exp": "Levedura fermenta a massa."}, {"q": "Ossos do adulto humano: cerca de", "op": ["A) 106", "B) 306", "C) 86", "D) 206"], "r": "D", "exp": "Adulto tem ~206 ossos."}];
const ativo={}; const ultimo={};
module.exports={name:'quizbiologia',aliases:[],description:'Quiz Biologia — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizbiologia* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🧬 *QUIZ BIOLOGIA*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizbiologia A* (ou B, C, D)');
 }};
