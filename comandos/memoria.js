// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const emojis=['🍎','🐶','⚽','🌙','⭐','🍕','🚗','🎵','🌸','🐱','🍇','🔥'];
const ativo={};
module.exports={name:'memoria',aliases:['memory'],description:'Jogo da memoria: decore a sequencia e repita',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const palpite=args.join(' ');
  if(ativo[jid]&&palpite){ const seq=ativo[jid]; delete ativo[jid];
   const norm=s=>s.replace(/\s+/g,'').trim();
   if(norm(palpite)===norm(seq.join(' '))||norm(palpite)===seq.join('')) await responder(sock,jid,msg,'✅ *VOCE ACERTOU!* Memoria de elefante! 🐘\n\nManda $memoria para outra rodada.');
   else await responder(sock,jid,msg,`❌ Errou! A sequencia era:\n${seq.join(' ')}\n\nManda $memoria para tentar de novo.`);
   return; }
  const seq=[]; const copia=[...emojis]; for(let i=0;i<4;i++){ seq.push(copia.splice(Math.floor(Math.random()*copia.length),1)[0]); }
  ativo[jid]=seq;
  await responder(sock,jid,msg,`🧠 *JOGO DA MEMORIA*\n\nDecore esta sequencia:\n\n${seq.join('  ')}\n\nAgora repita com: $memoria <emojis na ordem>`); } };
