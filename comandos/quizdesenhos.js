// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Quem é o rato famoso da Disney?", "op": ["A) Mickey Mouse", "B) Pernalonga", "C) Tom", "D) Scooby"], "r": "A", "exp": "Mickey, de 1928."}, {"q": "O coelho que come cenoura e diz 'o que há, velhinho?' é:", "op": ["A) Patolino", "B) Pernalonga", "C) Taz", "D) Frajola"], "r": "B", "exp": "Bugs Bunny."}, {"q": "Bob Esponja mora em:", "op": ["A) uma concha", "B) um castelo", "C) um abacaxi no fundo do mar", "D) uma caverna"], "r": "C", "exp": "Fenda do Biquíni."}, {"q": "Quem caça o Papa-Léguas?", "op": ["A) Frajola", "B) Tom", "C) Piu-Piu", "D) Coiote (Wile E.)"], "r": "D", "exp": "Coiote e suas armadilhas."}, {"q": "A família amarela de Springfield é:", "op": ["A) Os Simpsons", "B) Os Flintstones", "C) Os Jetsons", "D) Família Dinossauro"], "r": "A", "exp": "Homer, Marge, Bart..."}, {"q": "Scooby-Doo é um:", "op": ["A) gato", "B) cachorro medroso", "C) cavalo", "D) papagaio"], "r": "B", "exp": "Dogue alemão detetive."}, {"q": "Quem é o pato de chapéu de marinheiro da Disney?", "op": ["A) Patolino", "B) Gansolino", "C) Pato Donald", "D) Huguinho"], "r": "C", "exp": "Donald Duck."}, {"q": "Os Flintstones vivem na:", "op": ["A) era espacial", "B) Idade Média", "C) Roma antiga", "D) Idade da Pedra"], "r": "D", "exp": "Pedra lascada."}, {"q": "Pica-Pau tem a cabeça de cor:", "op": ["A) vermelha", "B) azul", "C) verde", "D) amarela"], "r": "A", "exp": "Topete vermelho."}, {"q": "Quem é o gato que persegue o Jerry?", "op": ["A) Frajola", "B) Tom", "C) Garfield", "D) Manda-Chuva"], "r": "B", "exp": "Tom e Jerry."}, {"q": "A Turma da Mônica foi criada por:", "op": ["A) Ziraldo", "B) Monteiro Lobato", "C) Mauricio de Sousa", "D) Angeli"], "r": "C", "exp": "Mauricio de Sousa."}, {"q": "Garfield é um gato que ama:", "op": ["A) peixe cru apenas", "B) leite apenas", "C) ração", "D) lasanha"], "r": "D", "exp": "Lasanha e dormir."}];
const ativo={}; const ultimo={};
module.exports={name:'quizdesenhos',aliases:[],description:'Quiz Desenhos Animados — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizdesenhos* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'📺 *QUIZ DESENHOS ANIMADOS*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizdesenhos A* (ou B, C, D)');
 }};
