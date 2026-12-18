// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Misturar azul e amarelo (tinta) dá:", "op": ["A) verde", "B) roxo", "C) laranja", "D) marrom sempre"], "r": "A", "exp": "Azul+amarelo=verde."}, {"q": "Qual é uma cor primária na pintura tradicional?", "op": ["A) verde", "B) vermelho", "C) roxo", "D) laranja"], "r": "B", "exp": "Vermelho, azul e amarelo."}, {"q": "A cor complementar do azul é:", "op": ["A) verde", "B) roxo", "C) laranja", "D) amarelo"], "r": "C", "exp": "Opostas no círculo cromático."}, {"q": "Branco é a soma de todas as cores da:", "op": ["A) tinta", "B) sombra", "C) madeira", "D) luz"], "r": "D", "exp": "Na luz, soma = branco."}, {"q": "Qual cor o céu parece por espalhar luz azul?", "op": ["A) azul", "B) verde", "C) vermelho", "D) amarelo"], "r": "A", "exp": "Espalhamento Rayleigh."}, {"q": "Misturar vermelho e branco dá:", "op": ["A) roxo", "B) rosa", "C) laranja", "D) cinza"], "r": "B", "exp": "Rosa é vermelho clareado."}, {"q": "O arco-íris tem quantas cores tradicionais?", "op": ["A) 5", "B) 9", "C) 7", "D) 3"], "r": "C", "exp": "Vermelho ao violeta: 7."}, {"q": "Preto em tinta resulta de:", "op": ["A) refletir tudo", "B) ser transparente", "C) brilhar", "D) absorver quase toda a luz"], "r": "D", "exp": "Absorve as cores."}, {"q": "Qual cor simboliza o sinal de pare?", "op": ["A) vermelho", "B) verde", "C) azul", "D) branco"], "r": "A", "exp": "Pare é vermelho."}, {"q": "Amarelo + vermelho (tinta) =", "op": ["A) verde", "B) laranja", "C) roxo", "D) rosa"], "r": "B", "exp": "Laranja."}, {"q": "A cor da clorofila é:", "op": ["A) azul", "B) marrom", "C) verde", "D) preta"], "r": "C", "exp": "Plantas verdes."}, {"q": "Cinza é mistura de:", "op": ["A) azul e verde", "B) vermelho e azul", "C) amarelo e roxo", "D) preto e branco"], "r": "D", "exp": "Preto+branco=cinza."}];
const ativo={}; const ultimo={};
module.exports={name:'quizcores',aliases:[],description:'Quiz Cores — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizcores* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🎨 *QUIZ CORES*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizcores A* (ou B, C, D)');
 }};
