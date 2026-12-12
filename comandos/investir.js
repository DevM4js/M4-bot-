// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
module.exports={name:'investir',aliases:['invest'],description:'Investe moedas: pode dobrar ou perder tudo (espera 5 min)',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const v=args[0]==='all'?u.moedas:parseInt(args[0]);
  if(!v||v<10){ await responder(sock,msg.key.remoteJid,msg,'Quanto você quer investir? 💰\nUse: $investir <valor> ou $investir all\nMínimo: 10 moedas.'); return; }
  if(v>u.moedas){ await responder(sock,msg.key.remoteJid,msg,`Você só tem ${u.moedas} moedas, não dá pra investir ${v} 😅`); return; }
  const agora=Date.now();
  if(agora-(u.ultimoInvestir||0)<300000){ const s=Math.ceil((300000-(agora-u.ultimoInvestir))/1000); await responder(sock,msg.key.remoteJid,msg,`Calma, investidor! 😅 Espera ${Math.ceil(s/60)} min pra investir de novo.`); return; }
  u.ultimoInvestir=agora;
  const sorte=Math.random();
  if(sorte<0.4){ u.moedas-=v; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`📉 O mercado desabou! Você perdeu *${v} moedas*...\n💰 Saldo: ${u.moedas} moedas.`); return; }
  if(sorte<0.7){ r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`📊 Ficou no zero a zero! Você não ganhou nem perdeu nada.\n💰 Saldo: ${u.moedas} moedas.`); return; }
  u.moedas+=v; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`📈 ESTOUROU! Seu investimento dobrou! +${v} moedas! 🎉\n💰 Saldo: ${u.moedas} moedas.`); } };
