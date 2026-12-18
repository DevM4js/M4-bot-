// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const perguntas=[{"q": "Qual é a unidade de força no SI?", "op": ["A) newton", "B) joule", "C) watt", "D) volt"], "r": "A", "exp": "Força se mede em newtons (N)."}, {"q": "A velocidade da luz no vácuo é cerca de:", "op": ["A) 300 km/s", "B) 300 mil km/s", "C) 30 mil km/s", "D) 1.000 km/s"], "r": "B", "exp": "≈299.792 km/s."}, {"q": "Quem formulou as leis do movimento clássico?", "op": ["A) Einstein apenas", "B) Galileu apenas", "C) Newton", "D) Bohr"], "r": "C", "exp": "As três leis são de Newton."}, {"q": "Energia de um objeto em movimento é:", "op": ["A) potencial", "B) térmica apenas", "C) elétrica apenas", "D) cinética"], "r": "D", "exp": "Movimento = energia cinética."}, {"q": "A gravidade na Terra acelera objetos a cerca de:", "op": ["A) 9,8 m/s²", "B) 1 m/s²", "C) 20 m/s²", "D) 0 m/s²"], "r": "A", "exp": "g≈9,8 m/s²."}, {"q": "Qual aparelho mede temperatura?", "op": ["A) barômetro", "B) termômetro", "C) voltímetro", "D) dinamômetro"], "r": "B", "exp": "Termômetro mede temperatura."}, {"q": "O som se propaga mais rápido em:", "op": ["A) vácuo", "B) ar frio", "C) sólidos", "D) espaço vazio"], "r": "C", "exp": "No vácuo o som nem se propaga."}, {"q": "Unidade de energia elétrica consumida na conta:", "op": ["A) volt", "B) ampère", "C) ohm", "D) kWh"], "r": "D", "exp": "Quilowatt-hora."}, {"q": "Um objeto em repouso tende a ficar em repouso por:", "op": ["A) inércia", "B) atrito apenas", "C) gravidade", "D) magnetismo"], "r": "A", "exp": "Primeira lei de Newton."}, {"q": "A luz do Sol leva cerca de quanto até a Terra?", "op": ["A) 8 segundos", "B) 8 minutos", "C) 1 hora", "D) instantâneo"], "r": "B", "exp": "≈8 min 20 s."}, {"q": "Qual cor tem maior comprimento de onda visível?", "op": ["A) violeta", "B) azul", "C) vermelho", "D) verde"], "r": "C", "exp": "Vermelho é o maior do visível."}, {"q": "Pressão é força dividida por:", "op": ["A) tempo", "B) massa", "C) distância", "D) área"], "r": "D", "exp": "P=F/A."}];
const ativo={}; const ultimo={};
module.exports={name:'quizfisica',aliases:[],description:'Quiz Física — quiz com 12 perguntas e explicação',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; const p=(args[0]||'').toUpperCase();
  if(ativo[jid]&&['A','B','C','D'].includes(p)){const a=ativo[jid];delete ativo[jid];
   const certo=p===a.r;
   await responder(sock,jid,msg,(certo?'✅ *ACERTOU!*':'❌ *ERROU!*')+'\n━━━━━━━━━━━━━━━\nResposta certa: *'+a.r+'*\n💡 '+a.exp+'\n\n👉 Manda *$quizfisica* pra próxima pergunta!');return;}
  let i; do{i=Math.floor(Math.random()*perguntas.length);}while(perguntas.length>1&&i===ultimo[jid]); ultimo[jid]=i;
  const q=perguntas[i]; ativo[jid]=q;
  await responder(sock,jid,msg,'🚀 *QUIZ FÍSICA*\n━━━━━━━━━━━━━━━\n❓ '+q.q+'\n\n'+q.op.join('\n')+'\n\n✍️ Responda: *$quizfisica A* (ou B, C, D)');
 }};
