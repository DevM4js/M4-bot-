// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é o planeta mais próximo do Sol?", "op": ["A) Mercúrio", "B) Vênus", "C) Terra", "D) Marte"], "r": "A", "exp": "Mercúrio é o primeiro."}, {"q": "A Lua gira em torno da Terra em cerca de:", "op": ["A) 7 dias", "B) 27 dias", "C) 365 dias", "D) 24 horas"], "r": "B", "exp": "Período orbital ~27,3 dias."}, {"q": "Qual planeta é conhecido como planeta vermelho?", "op": ["A) Júpiter", "B) Saturno", "C) Marte", "D) Vênus"], "r": "C", "exp": "Marte, pelo óxido de ferro."}, {"q": "O Sol é uma:", "op": ["A) planeta", "B) lua", "C) galáxia", "D) estrela"], "r": "D", "exp": "É uma estrela anã amarela."}, {"q": "Qual é o maior planeta do Sistema Solar?", "op": ["A) Júpiter", "B) Saturno", "C) Netuno", "D) Terra"], "r": "A", "exp": "Júpiter é o gigante."}, {"q": "A Via Láctea é:", "op": ["A) uma estrela", "B) nossa galáxia", "C) um planeta", "D) um cometa"], "r": "B", "exp": "Galáxia onde estamos."}, {"q": "Qual planeta tem anéis mais visíveis?", "op": ["A) Marte", "B) Mercúrio", "C) Saturno", "D) Vênus"], "r": "C", "exp": "Anéis de gelo e rocha."}, {"q": "Um ano-luz mede:", "op": ["A) tempo", "B) velocidade", "C) peso", "D) distância"], "r": "D", "exp": "Distância que a luz anda em 1 ano."}, {"q": "A estrela mais próxima da Terra é:", "op": ["A) o Sol", "B) Sírius", "C) Alfa Centauri", "D) Polar"], "r": "A", "exp": "O Sol, a 150 milhões de km."}, {"q": "Eclipse solar ocorre quando:", "op": ["A) a Terra fica entre Sol e Lua", "B) a Lua fica entre Sol e Terra", "C) o Sol apaga", "D) a Lua some"], "r": "B", "exp": "A Lua bloqueia o Sol."}, {"q": "Quantos planetas tem o Sistema Solar?", "op": ["A) 9", "B) 7", "C) 8", "D) 10"], "r": "C", "exp": "Desde 2006 são 8 oficiais."}, {"q": "A força que mantém planetas em órbita é:", "op": ["A) magnetismo", "B) atrito", "C) vento solar", "D) gravidade"], "r": "D", "exp": "Gravidade do Sol."}];
const ativo={}; const ultimo={};
module.exports={name:'quizastronomia',aliases:[],description:'Quiz Astronomia — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizastronomia* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🔭 *QUIZ ASTRONOMIA*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizastronomia A* (ou B, C, D)');
 }};
