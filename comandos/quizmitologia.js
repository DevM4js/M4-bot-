// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Quem é o deus do trovão na mitologia grega?", "op": ["A) Zeus", "B) Hades", "C) Poseidon", "D) Ares"], "r": "A", "exp": "Zeus comanda o Olimpo."}, {"q": "Poseidon é deus de:", "op": ["A) guerra", "B) mares", "C) amor", "D) sol"], "r": "B", "exp": "Deus dos mares."}, {"q": "Na mitologia nórdica, Thor usa:", "op": ["A) uma espada de fogo", "B) um arco", "C) um martelo (Mjölnir)", "D) um tridente"], "r": "C", "exp": "Martelo Mjölnir."}, {"q": "Quem roubou o fogo dos deuses para os humanos?", "op": ["A) Ícaro", "B) Hércules", "C) Orfeu", "D) Prometeu"], "r": "D", "exp": "Prometeu, titã."}, {"q": "A deusa grega da sabedoria é:", "op": ["A) Atena", "B) Afrodite", "C) Ártemis", "D) Hera"], "r": "A", "exp": "Atena, deusa da estratégia."}, {"q": "Hades governa:", "op": ["A) o céu", "B) o mundo dos mortos", "C) os mares", "D) a colheita"], "r": "B", "exp": "Reino dos mortos."}, {"q": "O herói que fez 12 trabalhos:", "op": ["A) Aquiles", "B) Ulisses", "C) Hércules (Héracles)", "D) Teseu"], "r": "C", "exp": "Doze trabalhos de Hércules."}, {"q": "Na mitologia egípcia, o deus do sol é:", "op": ["A) Osíris", "B) Anúbis", "C) Hórus apenas", "D) Rá"], "r": "D", "exp": "Rá, deus solar."}, {"q": "Medusa tinha serpentes no lugar de:", "op": ["A) cabelos", "B) braços", "C) pernas", "D) olhos"], "r": "A", "exp": "Cabelos de serpentes."}, {"q": "O cavalo alado da mitologia grega é:", "op": ["A) Centauro", "B) Pégaso", "C) Minotauro", "D) Grifo"], "r": "B", "exp": "Pégaso."}, {"q": "Afrodite é deusa de:", "op": ["A) guerra", "B) caça", "C) amor e beleza", "D) sabedoria"], "r": "C", "exp": "Amor e beleza."}, {"q": "Na mitologia brasileira, o Curupira tem:", "op": ["A) asas", "B) um olho só", "C) cauda de peixe", "D) pés virados para trás"], "r": "D", "exp": "Pés invertidos na mata."}];
const ativo={}; const ultimo={};
module.exports={name:'quizmitologia',aliases:[],description:'Quiz Mitologia — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizmitologia* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'⚡ *QUIZ MITOLOGIA*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizmitologia A* (ou B, C, D)');
 }};
