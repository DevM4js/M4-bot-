// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual planeta é o mais quente?", "op": ["A) Vênus", "B) Mercúrio", "C) Marte", "D) Júpiter"], "r": "A", "exp": "Efeito estufa de Vênus."}, {"q": "Qual planeta gira 'deitado'?", "op": ["A) Netuno", "B) Urano", "C) Saturno", "D) Terra"], "r": "B", "exp": "Eixo inclinado 98°."}, {"q": "O planeta mais distante do Sol é:", "op": ["A) Urano", "B) Saturno", "C) Netuno", "D) Plutão (anão)"], "r": "C", "exp": "Netuno, o oitavo."}, {"q": "Marte tem quantas luas?", "op": ["A) 1", "B) 0", "C) 10", "D) 2"], "r": "D", "exp": "Fobos e Deimos."}, {"q": "Qual planeta tem a Grande Mancha Vermelha?", "op": ["A) Júpiter", "B) Marte", "C) Vênus", "D) Netuno"], "r": "A", "exp": "Tempestade gigante."}, {"q": "A Terra leva quanto tempo para orbitar o Sol?", "op": ["A) 30 dias", "B) 365 dias", "C) 24 horas", "D) 12 anos"], "r": "B", "exp": "Um ano."}, {"q": "Qual planeta é conhecido por ventos supersônicos?", "op": ["A) Mercúrio", "B) Vênus", "C) Netuno", "D) Marte"], "r": "C", "exp": "Ventos de 2.000 km/h."}, {"q": "Saturno flutuaria em água porque:", "op": ["A) é oco", "B) é de gelo puro", "C) não tem massa", "D) é pouco denso"], "r": "D", "exp": "Densidade menor que a água."}, {"q": "Mercúrio tem atmosfera:", "op": ["A) quase nenhuma", "B) densa e quente", "C) de oxigênio", "D) de metano azul"], "r": "A", "exp": "Exosfera finíssima."}, {"q": "Qual planeta é chamado de 'estrela d'alva'?", "op": ["A) Marte", "B) Vênus", "C) Júpiter", "D) Mercúrio"], "r": "B", "exp": "Brilha ao amanhecer."}, {"q": "Júpiter tem uma lua com oceano sob o gelo:", "op": ["A) Lua", "B) Titã apenas", "C) Europa", "D) Fobos"], "r": "C", "exp": "Europa pode ter vida."}, {"q": "O dia em Vênus dura mais que:", "op": ["A) um mês terrestre", "B) uma semana", "C) nada", "D) seu ano"], "r": "D", "exp": "Rotação lentíssima retrógrada."}];
const ativo={}; const ultimo={};
module.exports={name:'quizplanetas',aliases:[],description:'Quiz Planetas — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizplanetas* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🪐 *QUIZ PLANETAS*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizplanetas A* (ou B, C, D)');
 }};
