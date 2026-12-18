// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "O que significa a sigla ABS nos freios?", "op": ["A) sistema antitravamento", "B) freio a ar", "C) turbo", "D) piloto automático"], "r": "A", "exp": "Evita travar as rodas."}, {"q": "Qual combustível é renovável e comum no Brasil?", "op": ["A) diesel", "B) etanol", "C) querosene", "D) gás natural apenas"], "r": "B", "exp": "Etanol de cana-de-açúcar."}, {"q": "O motor a combustão queima mistura de ar e:", "op": ["A) água", "B) óleo apenas", "C) combustível", "D) vapor"], "r": "C", "exp": "Ar + combustível."}, {"q": "Quantos pneus tem um carro comum (sem estepe)?", "op": ["A) 5", "B) 6", "C) 3", "D) 4"], "r": "D", "exp": "Quatro rodas."}, {"q": "O velocímetro mede:", "op": ["A) velocidade", "B) combustível", "C) temperatura", "D) quilometragem total"], "r": "A", "exp": "Km/h do veículo."}, {"q": "Qual peça resfria o motor?", "op": ["A) escapamento", "B) radiador", "C) amortecedor", "D) volante"], "r": "B", "exp": "Radiador dissipa calor."}, {"q": "Carro elétrico usa como fonte principal:", "op": ["A) gasolina", "B) diesel", "C) bateria", "D) etanol"], "r": "C", "exp": "Bateria recarregável."}, {"q": "O cinto de segurança serve para:", "op": ["A) economizar combustível", "B) aumentar velocidade", "C) esfriar o motor", "D) proteger em colisões"], "r": "D", "exp": "Segura o ocupante."}, {"q": "Qual país é a origem da Toyota?", "op": ["A) Japão", "B) Coreia do Sul", "C) Alemanha", "D) EUA"], "r": "A", "exp": "Toyota é japonesa."}, {"q": "A marcha ré serve para:", "op": ["A) acelerar mais", "B) andar para trás", "C) frear", "D) ligar o ar"], "r": "B", "exp": "Engrenagem de ré."}, {"q": "O que indica a luz de óleo no painel?", "op": ["A) tanque cheio", "B) farol ligado", "C) problema de lubrificação", "D) porta aberta"], "r": "C", "exp": "Verificar óleo do motor."}, {"q": "Pneu careca aumenta risco de:", "op": ["A) economia", "B) aderência", "C) silêncio", "D) aquaplanagem"], "r": "D", "exp": "Perde sulcos que escoam água."}];
const ativo={}; const ultimo={};
module.exports={name:'quizcarros',aliases:[],description:'Quiz Carros — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizcarros* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🚗 *QUIZ CARROS*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizcarros A* (ou B, C, D)');
 }};
