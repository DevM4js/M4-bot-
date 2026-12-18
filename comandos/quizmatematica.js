// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Quanto é 7 × 8?", "op": ["A) 56", "B) 48", "C) 54", "D) 64"], "r": "A", "exp": "7×8=56."}, {"q": "Qual é a raiz quadrada de 144?", "op": ["A) 14", "B) 12", "C) 16", "D) 11"], "r": "B", "exp": "12×12=144."}, {"q": "Quanto é 15% de 200?", "op": ["A) 15", "B) 25", "C) 30", "D) 45"], "r": "C", "exp": "10% é 20 e 5% é 10, total 30."}, {"q": "Se x+9=20, x vale:", "op": ["A) 9", "B) 29", "C) 10", "D) 11"], "r": "D", "exp": "20−9=11."}, {"q": "Quanto é 2³ (2 ao cubo)?", "op": ["A) 8", "B) 6", "C) 9", "D) 12"], "r": "A", "exp": "2×2×2=8."}, {"q": "Qual número é primo?", "op": ["A) 21", "B) 17", "C) 27", "D) 33"], "r": "B", "exp": "17 só divide por 1 e por ele mesmo."}, {"q": "Quanto é 100 ÷ 4 + 5?", "op": ["A) 20", "B) 45", "C) 30", "D) 25"], "r": "C", "exp": "Divisão primeiro: 25+5=30."}, {"q": "Um triângulo tem ângulos 90° e 45°. O terceiro mede:", "op": ["A) 90°", "B) 30°", "C) 60°", "D) 45°"], "r": "D", "exp": "A soma interna é 180°: 180−135=45°."}, {"q": "Quanto é 3/4 de 80?", "op": ["A) 60", "B) 40", "C) 20", "D) 70"], "r": "A", "exp": "80÷4=20; 20×3=60."}, {"q": "Qual é o próximo número: 2, 6, 12, 20, ?", "op": ["A) 24", "B) 30", "C) 28", "D) 32"], "r": "B", "exp": "Diferenças 4,6,8,10: 20+10=30."}, {"q": "Quanto é (−5) + 12?", "op": ["A) −7", "B) 17", "C) 7", "D) −17"], "r": "C", "exp": "12−5=7."}, {"q": "Área de um quadrado de lado 9 cm:", "op": ["A) 36 cm²", "B) 18 cm²", "C) 72 cm²", "D) 81 cm²"], "r": "D", "exp": "Área=lado²=9²=81 cm²."}];
const ativo={}; const ultimo={};
module.exports={name:'quizmatematica',aliases:[],description:'Quiz Matemática — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizmatematica* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🔢 *QUIZ MATEMÁTICA*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizmatematica A* (ou B, C, D)');
 }};
