// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é o país mais populoso do mundo?", "op": ["A) Índia", "B) China", "C) EUA", "D) Indonésia"], "r": "A", "exp": "Índia passou a China em 2023."}, {"q": "A capital do Canadá é:", "op": ["A) Toronto", "B) Ottawa", "C) Vancouver", "D) Montreal"], "r": "B", "exp": "Ottawa, não Toronto."}, {"q": "Qual país tem formato de bota?", "op": ["A) Espanha", "B) Grécia", "C) Itália", "D) Portugal"], "r": "C", "exp": "Península Itálica."}, {"q": "O menor país do mundo é:", "op": ["A) Mônaco", "B) Malta", "C) Liechtenstein", "D) Vaticano"], "r": "D", "exp": "Cidade do Vaticano."}, {"q": "Qual país é uma ilha e tem cangurus?", "op": ["A) Austrália", "B) Nova Zelândia", "C) Madagascar", "D) Japão"], "r": "A", "exp": "Cangurus australianos."}, {"q": "A capital da Coreia do Sul é:", "op": ["A) Busan", "B) Seul", "C) Pyongyang", "D) Tóquio"], "r": "B", "exp": "Seul."}, {"q": "Qual país africano tem as pirâmides de Gizé?", "op": ["A) Marrocos", "B) Nigéria", "C) Egito", "D) Quênia"], "r": "C", "exp": "Pirâmides egípcias."}, {"q": "O idioma oficial do Brasil é:", "op": ["A) espanhol", "B) inglês", "C) francês", "D) português"], "r": "D", "exp": "Português brasileiro."}, {"q": "Qual país tem mais ilhas no mundo?", "op": ["A) Suécia", "B) Indonésia", "C) Filipinas", "D) Japão"], "r": "A", "exp": "Suécia, >200 mil ilhas."}, {"q": "A capital da Islândia é:", "op": ["A) Oslo", "B) Reykjavik", "C) Helsinque", "D) Dublin"], "r": "B", "exp": "Reykjavik."}, {"q": "Qual país é atravessado pela linha do Equador e tem Galápagos?", "op": ["A) Peru", "B) Colômbia", "C) Equador", "D) Chile"], "r": "C", "exp": "Ilhas Galápagos."}, {"q": "O país do tango e do mate rio-platense:", "op": ["A) Uruguai apenas", "B) Paraguai", "C) Bolívia", "D) Argentina"], "r": "D", "exp": "Tango argentino."}];
const ativo={}; const ultimo={};
module.exports={name:'quizpaises',aliases:[],description:'Quiz Países — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizpaises* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🌐 *QUIZ PAÍSES*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizpaises A* (ou B, C, D)');
 }};
