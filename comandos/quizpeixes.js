// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é o maior peixe do mundo?", "op": ["A) tubarão-baleia", "B) tubarão-branco", "C) atum", "D) pirarucu"], "r": "A", "exp": "Tubarão-baleia, até 12 m."}, {"q": "Peixes respiram por:", "op": ["A) pulmões sempre", "B) brânquias", "C) pele apenas", "D) nariz"], "r": "B", "exp": "Extraem O₂ da água."}, {"q": "O cavalo-marinho macho:", "op": ["A) põe ovos na areia", "B) não participa", "C) carrega os filhotes na bolsa", "D) cuida só depois"], "r": "C", "exp": "Gestação masculina."}, {"q": "Qual peixe brasileiro pode dar choque elétrico?", "op": ["A) tilápia", "B) lambari", "C) bagre comum", "D) poraquê"], "r": "D", "exp": "Enguia-elétrica amazônica."}, {"q": "O salmão nasce em rio e vive:", "op": ["A) no mar, voltando ao rio", "B) só em aquário", "C) no deserto", "D) em lago salgado apenas"], "r": "A", "exp": "Migração famosa."}, {"q": "Qual peixe tem forma achatada e vive no fundo?", "op": ["A) sardinha", "B) arraia", "C) cavalo-marinho", "D) peixe-palhaço"], "r": "B", "exp": "Arraia é cartilaginosa."}, {"q": "Peixe-palhaço vive em parceria com:", "op": ["A) tubarão", "B) tartaruga", "C) anêmona", "D) coral morto"], "r": "C", "exp": "Proteção mútua."}, {"q": "A piranha é típica de:", "op": ["A) oceano Ártico", "B) rios da Europa", "C) lago africano apenas", "D) rios da América do Sul"], "r": "D", "exp": "Bacia Amazônica e Pantanal."}, {"q": "Qual peixe de aquário é famoso e colorido do Japão?", "op": ["A) carpa koi", "B) tilápia", "C) atum", "D) bacalhau"], "r": "A", "exp": "Koi ornamental."}, {"q": "Tubarões têm esqueleto de:", "op": ["A) osso duro", "B) cartilagem", "C) madeira", "D) concha"], "r": "B", "exp": "Peixes cartilaginosos."}, {"q": "O baiacu infla o corpo para:", "op": ["A) nadar rápido", "B) atrair presa", "C) se defender", "D) respirar"], "r": "C", "exp": "Parece maior ao predador."}, {"q": "Qual peixe migra e é símbolo da Páscoa no Brasil?", "op": ["A) sardinha", "B) atum", "C) anchova", "D) bacalhau"], "r": "D", "exp": "Bacalhau de águas frias."}];
const ativo={}; const ultimo={};
module.exports={name:'quizpeixes',aliases:[],description:'Quiz Peixes — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizpeixes* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🐠 *QUIZ PEIXES*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizpeixes A* (ou B, C, D)');
 }};
