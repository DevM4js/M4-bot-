// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const lista=[['O que tem boca mas nao fala, tem leito mas nao dorme?','rio'],['O que sobe e nunca desce?','idade'],['O que tem dentes mas nao morde?','pente'],['Quanto mais seco, mais molhado fica?','toalha'],['O que e seu, mas os outros usam mais que voce?','nome'],['O que tem 4 pernas de manha, 2 ao meio-dia e 3 a noite?','homem'],['O que passa na frente do sol sem fazer sombra?','vento'],['O que voce pode pegar mas nao pode jogar?','frio']];
const ativo={};
module.exports={name:'charada',aliases:['enigma','adivinha'],description:'Charada com resposta',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const palpite=args.join(' ').toLowerCase();
  if(ativo[jid]&&palpite){ const a=ativo[jid]; delete ativo[jid];
   if(palpite.includes(a[1])) await responder(sock,jid,msg,'✅ Acertou! A resposta era *'+a[1]+'*. Parabens!');
   else await responder(sock,jid,msg,'❌ Errou! A resposta era *'+a[1]+'*. Manda $charada para outra.');
   return; }
  const c=lista[Math.floor(Math.random()*lista.length)]; ativo[jid]=c;
  await responder(sock,jid,msg,`🧩 *CHARADA*\n\n${c[0]}\n\nResponda com: $charada <sua resposta>`); } };
