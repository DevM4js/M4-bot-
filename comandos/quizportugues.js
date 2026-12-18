// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual palavra está escrita corretamente?", "op": ["A) exceção", "B) excessão", "C) eceção", "D) exseção"], "r": "A", "exp": "'Exceção' se escreve com x e ç."}, {"q": "O plural de 'cidadão' é:", "op": ["A) cidadões", "B) cidadãos", "C) cidadães", "D) cidadãoes"], "r": "B", "exp": "Cidadão → cidadãos."}, {"q": "Em 'Ela correu rápido', 'rápido' indica:", "op": ["A) tempo", "B) lugar", "C) modo", "D) negacão"], "r": "C", "exp": "Indica como ela correu: modo."}, {"q": "Qual é o antônimo de 'alegre'?", "op": ["A) feliz", "B) contente", "C) animado", "D) triste"], "r": "D", "exp": "Antônimo é o oposto: triste."}, {"q": "A palavra 'árvore' é:", "op": ["A) proparoxítona", "B) paroxítona", "C) oxítona", "D) monossílaba"], "r": "A", "exp": "Sílaba forte ÁR, antepenúltima."}, {"q": "Qual frase usa crase corretamente?", "op": ["A) Vou à pé.", "B) Vou à escola.", "C) Cheguei à casa ontem à noite toda.", "D) Falei à ele."], "r": "B", "exp": "'À escola' = a + a escola."}, {"q": "O feminino de 'ator' é:", "op": ["A) atora", "B) atrizista", "C) atriz", "D) atores"], "r": "C", "exp": "Ator → atriz."}, {"q": "'Chuva' é um substantivo:", "op": ["A) próprio", "B) coletivo", "C) composto", "D) comum"], "r": "D", "exp": "Nomeia algo em geral: comum."}, {"q": "Qual é o verbo em 'Nós estudamos ontem'?", "op": ["A) estudamos", "B) nós", "C) ontem", "D) nenhum"], "r": "A", "exp": "'Estudamos' é a ação."}, {"q": "Sinônimo de 'rápido':", "op": ["A) lento", "B) veloz", "C) calmo", "D) fraco"], "r": "B", "exp": "Veloz tem sentido parecido."}, {"q": "O aumentativo de 'casa' é:", "op": ["A) casinha", "B) casal", "C) casarão", "D) casinha grande"], "r": "C", "exp": "Casa → casarão."}, {"q": "Em 'O livro que li era bom', 'que' retoma:", "op": ["A) li", "B) bom", "C) era", "D) livro"], "r": "D", "exp": "'Que' se refere a 'livro'."}];
const ativo={}; const ultimo={};
module.exports={name:'quizportugues',aliases:[],description:'Quiz Português — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizportugues* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'📚 *QUIZ PORTUGUÊS*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizportugues A* (ou B, C, D)');
 }};
