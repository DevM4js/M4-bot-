// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'loteria',aliases:['lotto','mega'],description:'Sorteio de 6 numeros de 1 a 60',
 async run(sock,msg,args){ const nums=args.map(n=>parseInt(n)).filter(n=>n>=1&&n<=60);
  if(nums.length!==6||new Set(nums).size!==6){ await responder(sock,msg.key.remoteJid,msg,'Use: $loteria <6 numeros de 1 a 60>\nEx: $loteria 5 12 23 34 45 56'); return; }
  const sorteio=[]; while(sorteio.length<6){ const n=Math.floor(Math.random()*60)+1; if(!sorteio.includes(n)) sorteio.push(n); }
  const acertos=nums.filter(n=>sorteio.includes(n));
  await responder(sock,msg.key.remoteJid,msg,`🎱 *LOTERIA M4 BOT*\n\nSeus numeros: ${nums.join(', ')}\nSorteio: ${sorteio.sort((a,b)=>a-b).join(', ')}\n\n✅ Acertos: *${acertos.length}* ${acertos.length?'('+acertos.join(', ')+')':''}\n${acertos.length===6?'🎉 VOCE GANHOU NA LOTERIA!':acertos.length>=4?'😊 Quase la!':'😢 Nao foi dessa vez.'}`); } };
