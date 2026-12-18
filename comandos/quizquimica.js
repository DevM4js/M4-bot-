// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é o símbolo químico do ouro?", "op": ["A) Au", "B) Ag", "C) Fe", "D) O"], "r": "A", "exp": "Au vem de aurum, em latim."}, {"q": "A fórmula da água é:", "op": ["A) CO₂", "B) H₂O", "C) O₂", "D) NaCl"], "r": "B", "exp": "Dois hidrogênios e um oxigênio."}, {"q": "O pH de uma solução neutra é:", "op": ["A) 0", "B) 14", "C) 7", "D) 1"], "r": "C", "exp": "pH 7 é neutro; menor é ácido."}, {"q": "Qual gás respiramos para viver?", "op": ["A) nitrogênio puro", "B) gás carbônico", "C) hélio", "D) oxigênio"], "r": "D", "exp": "Usamos o oxigênio do ar."}, {"q": "NaCl é o nome químico de:", "op": ["A) sal de cozinha", "B) açúcar", "C) vinagre", "D) ferro"], "r": "A", "exp": "Cloreto de sódio."}, {"q": "O símbolo Fe representa:", "op": ["A) flúor", "B) ferro", "C) fósforo", "D) chumbo"], "r": "B", "exp": "Fe vem de ferrum."}, {"q": "Quantos prótons tem o hidrogênio?", "op": ["A) 2", "B) 0", "C) 1", "D) 8"], "r": "C", "exp": "Número atômico do H é 1."}, {"q": "CO₂ é:", "op": ["A) oxigênio", "B) metano", "C) ozônio", "D) gás carbônico"], "r": "D", "exp": "Dióxido de carbono."}, {"q": "Qual estado da matéria tem forma própria?", "op": ["A) sólido", "B) líquido", "C) gasoso", "D) plasma apenas"], "r": "A", "exp": "Sólidos mantêm a forma."}, {"q": "A tabela periódica organiza elementos por:", "op": ["A) cor", "B) número atômico", "C) preço", "D) tamanho"], "r": "B", "exp": "Ordem crescente de prótons."}, {"q": "O símbolo do sódio é:", "op": ["A) S", "B) So", "C) Na", "D) N"], "r": "C", "exp": "Na vem de natrium."}, {"q": "Queima de madeira é uma reação de:", "op": ["A) fusão", "B) evaporação", "C) condensação", "D) combustão"], "r": "D", "exp": "Combustão libera calor e luz."}];
const ativo={}; const ultimo={};
module.exports={name:'quizquimica',aliases:[],description:'Quiz Química — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizquimica* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'⚗️ *QUIZ QUÍMICA*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizquimica A* (ou B, C, D)');
 }};
