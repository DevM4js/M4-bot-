// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual fruta é rica em vitamina C e cítrica?", "op": ["A) laranja", "B) banana", "C) maçã", "D) pera"], "r": "A", "exp": "Laranja é cítrica."}, {"q": "A banana é rica em qual mineral?", "op": ["A) ferro apenas", "B) potássio", "C) cálcio apenas", "D) sódio"], "r": "B", "exp": "Potássio ajuda músculos."}, {"q": "Qual fruta tem caroço grande e polpa verde/amarela?", "op": ["A) uva", "B) morango", "C) abacate", "D) kiwi"], "r": "C", "exp": "Abacate tem um caroço."}, {"q": "O açaí é típico de qual região do Brasil?", "op": ["A) Pampas", "B) Sertão seco apenas", "C) Pantanal apenas", "D) Amazônia"], "r": "D", "exp": "Fruta amazônica."}, {"q": "Qual fruta nasce em cachos e vira vinho?", "op": ["A) uva", "B) manga", "C) melancia", "D) abacaxi"], "r": "A", "exp": "Uva fermenta em vinho."}, {"q": "A melancia é composta principalmente de:", "op": ["A) gordura", "B) água", "C) proteína", "D) amido"], "r": "B", "exp": "Mais de 90% água."}, {"q": "Qual fruta cítrica é verde e azeda?", "op": ["A) tangerina doce", "B) mamão", "C) limão", "D) figo"], "r": "C", "exp": "Limão é ácido."}, {"q": "O morango, botanicamente, é:", "op": ["A) uma baga verdadeira", "B) uma noz", "C) um legume", "D) um pseudofruto"], "r": "D", "exp": "A parte vermelha não é o fruto."}, {"q": "Qual fruta tropical tem coroa de folhas?", "op": ["A) abacaxi", "B) coco", "C) banana", "D) goiaba"], "r": "A", "exp": "Abacaxi tem coroa."}, {"q": "A manga é originária de qual continente?", "op": ["A) Europa", "B) Ásia", "C) África do Sul apenas", "D) Oceania"], "r": "B", "exp": "Originária do sul da Ásia."}, {"q": "Qual fruta seca é a uva desidratada?", "op": ["A) ameixa seca", "B) tâmara", "C) uva-passa", "D) figo seco"], "r": "C", "exp": "Passa é uva seca."}, {"q": "O kiwi tem polpa geralmente de cor:", "op": ["A) roxa", "B) branca", "C) preta", "D) verde"], "r": "D", "exp": "Verde com sementinhas."}];
const ativo={}; const ultimo={};
module.exports={name:'quizfrutas',aliases:[],description:'Quiz Frutas — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizfrutas* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🍎 *QUIZ FRUTAS*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizfrutas A* (ou B, C, D)');
 }};
