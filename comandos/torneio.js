// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
module.exports={name:'torneio',aliases:['tournament'],description:'Entra num torneio valendo moedas (espera 30 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const agora=Date.now();
  if(agora-(u.ultimoTorneio||0)<1800000){ const s=Math.ceil((1800000-(agora-u.ultimoTorneio))/1000); await responder(sock,msg.key.remoteJid,msg,`O próximo torneio ainda não começou... ⏳\nEspera ${Math.ceil(s/60)} min.`); return; }
  if(u.moedas<30){ await responder(sock,msg.key.remoteJid,msg,'O torneio custa 30 moedas pra entrar e você não tem 😅\nTrabalha um pouco com $trabalhar e volta!'); return; }
  u.moedas-=30; u.ultimoTorneio=agora;
  const sorte=Math.random();
  let premio=0, lugar='';
  if(sorte<0.15){ premio=200; lugar='🥇 1º LUGAR!'; }
  else if(sorte<0.4){ premio=100; lugar='🥈 2º lugar!'; }
  else if(sorte<0.65){ premio=50; lugar='🥉 3º lugar!'; }
  else { lugar='Você foi eliminado na primeira rodada... 😢'; }
  u.moedas+=premio; r.save(id,u); r.addXP(id,15);
  await responder(sock,msg.key.remoteJid,msg,`${lugar}\n🏆 *TORNEIO*\n\n${premio>0?`Prêmio: +${premio} moedas! 🎉`:'Sem prêmio dessa vez. Treina mais e tenta de novo!'}\n+15 XP\n💰 Saldo: ${u.moedas} moedas.`); } };
