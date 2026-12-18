// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é a maior cidade do Brasil em população?", "op": ["A) São Paulo", "B) Rio de Janeiro", "C) Brasília", "D) Salvador"], "r": "A", "exp": "SP, mais de 11 milhões."}, {"q": "A Torre Eiffel fica em:", "op": ["A) Londres", "B) Paris", "C) Roma", "D) Berlim"], "r": "B", "exp": "Paris, França."}, {"q": "Qual cidade é a capital do Japão?", "op": ["A) Osaka", "B) Kyoto", "C) Tóquio", "D) Nagoya"], "r": "C", "exp": "Tóquio."}, {"q": "O Cristo Redentor fica em:", "op": ["A) São Paulo", "B) Belo Horizonte", "C) Salvador", "D) Rio de Janeiro"], "r": "D", "exp": "Corcovado, Rio."}, {"q": "Qual cidade americana é conhecida como Big Apple?", "op": ["A) Nova York", "B) Los Angeles", "C) Chicago", "D) Miami"], "r": "A", "exp": "Nova York."}, {"q": "A capital da Austrália é:", "op": ["A) Sydney", "B) Camberra", "C) Melbourne", "D) Perth"], "r": "B", "exp": "Camberra, não Sydney."}, {"q": "Qual cidade tem os canais e gôndolas?", "op": ["A) Amsterdã apenas", "B) Bruges apenas", "C) Veneza", "D) Estocolmo"], "r": "C", "exp": "Veneza, Itália."}, {"q": "Machu Picchu fica perto de qual cidade peruana?", "op": ["A) Lima", "B) Arequipa", "C) Trujillo", "D) Cusco"], "r": "D", "exp": "Região de Cusco."}, {"q": "Qual é a capital da Argentina?", "op": ["A) Buenos Aires", "B) Córdoba", "C) Rosário", "D) Mendoza"], "r": "A", "exp": "Buenos Aires."}, {"q": "A cidade de Petra, esculpida na pedra, fica na:", "op": ["A) Egito", "B) Jordânia", "C) Turquia", "D) Grécia"], "r": "B", "exp": "Petra, Jordânia."}, {"q": "Qual cidade brasileira é conhecida como Cidade Maravilhosa?", "op": ["A) Fortaleza", "B) Recife", "C) Rio de Janeiro", "D) Curitiba"], "r": "C", "exp": "Rio de Janeiro."}, {"q": "O Coliseu fica em:", "op": ["A) Atenas", "B) Madri", "C) Lisboa", "D) Roma"], "r": "D", "exp": "Roma, Itália."}];
const ativo={}; const ultimo={};
module.exports={name:'quizcidades',aliases:[],description:'Quiz Cidades — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizcidades* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🏙️ *QUIZ CIDADES*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizcidades A* (ou B, C, D)');
 }};
