// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Como se diz 'obrigado' em inglês?", "op": ["A) thank you", "B) please", "C) sorry", "D) hello"], "r": "A", "exp": "Thank you = obrigado."}, {"q": "'Apple' significa:", "op": ["A) banana", "B) maçã", "C) laranja", "D) uva"], "r": "B", "exp": "Apple é maçã."}, {"q": "Qual é o passado de 'go'?", "op": ["A) goed", "B) gone to", "C) went", "D) goes"], "r": "C", "exp": "Go → went (irregular)."}, {"q": "'How are you?' pergunta:", "op": ["A) onde você mora", "B) qual seu nome", "C) quantos anos", "D) como você está"], "r": "D", "exp": "É 'como você está?'."}, {"q": "O plural de 'child' é:", "op": ["A) children", "B) childs", "C) childes", "D) childrens"], "r": "A", "exp": "Child → children."}, {"q": "'Book' significa:", "op": ["A) caderno de desenho", "B) livro", "C) caneta", "D) mesa"], "r": "B", "exp": "Book é livro."}, {"q": "Como se diz 'água'?", "op": ["A) milk", "B) juice", "C) water", "D) coffee"], "r": "C", "exp": "Water é água."}, {"q": "'I am happy' significa:", "op": ["A) estou triste", "B) estou com fome", "C) estou cansado", "D) estou feliz"], "r": "D", "exp": "Happy = feliz."}, {"q": "Qual número é 'fifteen'?", "op": ["A) 15", "B) 50", "C) 5", "D) 51"], "r": "A", "exp": "Fifteen=15; fifty=50."}, {"q": "'Dog' é:", "op": ["A) gato", "B) cachorro", "C) pássaro", "D) peixe"], "r": "B", "exp": "Dog é cachorro."}, {"q": "O oposto de 'big' é:", "op": ["A) tall", "B) fast", "C) small", "D) new"], "r": "C", "exp": "Big=grande, small=pequeno."}, {"q": "'See you later' significa:", "op": ["A) bom dia", "B) boa noite", "C) com licença", "D) até logo"], "r": "D", "exp": "É despedida: até logo."}];
const ativo={}; const ultimo={};
module.exports={name:'quizingles',aliases:[],description:'Quiz Inglês — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizingles* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🇬🇧 *QUIZ INGLÊS*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizingles A* (ou B, C, D)');
 }};
