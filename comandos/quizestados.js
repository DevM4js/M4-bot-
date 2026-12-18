// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é o maior estado do Brasil?", "op": ["A) Amazonas", "B) Pará", "C) Mato Grosso", "D) Minas Gerais"], "r": "A", "exp": "Amazonas, 1,57 milhão km²."}, {"q": "A capital do Paraná é:", "op": ["A) Londrina", "B) Curitiba", "C) Maringá", "D) Ponta Grossa"], "r": "B", "exp": "Curitiba."}, {"q": "Qual estado tem a capital Salvador?", "op": ["A) Sergipe", "B) Alagoas", "C) Bahia", "D) Pernambuco"], "r": "C", "exp": "Salvador, BA."}, {"q": "O estado do Rio Grande do Sul faz fronteira com:", "op": ["A) Paraguai e Bolívia", "B) Peru", "C) Colômbia", "D) Uruguai e Argentina"], "r": "D", "exp": "Sul do Brasil."}, {"q": "Qual é o menor estado brasileiro?", "op": ["A) Sergipe", "B) Alagoas", "C) Rio de Janeiro", "D) Espírito Santo"], "r": "A", "exp": "Sergipe é o menor."}, {"q": "A capital de Minas Gerais é:", "op": ["A) Ouro Preto", "B) Belo Horizonte", "C) Uberlândia", "D) Juiz de Fora"], "r": "B", "exp": "BH."}, {"q": "Qual estado é conhecido pelo Pantanal (com MS)?", "op": ["A) Goiás", "B) Tocantins", "C) Mato Grosso", "D) Rondônia"], "r": "C", "exp": "Pantanal em MT e MS."}, {"q": "Fortaleza é capital de:", "op": ["A) Piauí", "B) Rio Grande do Norte", "C) Paraíba", "D) Ceará"], "r": "D", "exp": "Ceará."}, {"q": "Qual estado foi criado em 1988?", "op": ["A) Tocantins", "B) Roraima", "C) Amapá", "D) Rondônia"], "r": "A", "exp": "Tocantins, Constituição de 1988."}, {"q": "A capital do Acre é:", "op": ["A) Porto Velho", "B) Rio Branco", "C) Macapá", "D) Boa Vista"], "r": "B", "exp": "Rio Branco."}, {"q": "Qual estado tem o maior litoral?", "op": ["A) Maranhão", "B) São Paulo", "C) Bahia", "D) Ceará"], "r": "C", "exp": "Bahia, ~1.183 km."}, {"q": "Florianópolis é capital de:", "op": ["A) Paraná", "B) Rio Grande do Sul", "C) Espírito Santo", "D) Santa Catarina"], "r": "D", "exp": "Ilha de Santa Catarina."}];
const ativo={}; const ultimo={};
module.exports={name:'quizestados',aliases:[],description:'Quiz Estados Do Brasil — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizestados* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🇧🇷 *QUIZ ESTADOS DO BRASIL*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizestados A* (ou B, C, D)');
 }};
