// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
const HABS={guerreiro:{nome:'Fúria do Guerreiro',txt:'Você soltou um grito de guerra e esmagou tudo na frente! 💥'},mago:{nome:'Bola de Fogo',txt:'Você lançou uma bola de fogo gigante! 🔥'},arqueiro:{nome:'Tiro Certeiro',txt:'Sua flecha voou certeira, sem erro! 🎯'},assassino:{nome:'Golpe Furtivo',txt:'Você sumiu nas sombras e voltou com um prêmio... 🥷'},ladino:{nome:'Roubo Furtivo',txt:'Você sumiu nas sombras e voltou com um prêmio... 🗡️'}};
module.exports={name:'habilidade',aliases:['hab','skill'],description:'Usa a habilidade da sua classe (espera 10 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  if(!u.classe){ await responder(sock,msg.key.remoteJid,msg,'Você não tem classe ainda! 😅\nEscolhe uma com $classe <guerreiro|mago|arqueiro|ladino>'); return; }
  const agora=Date.now();
  if(agora-(u.ultimaHabilidade||0)<600000){ const s=Math.ceil((600000-(agora-u.ultimaHabilidade))/1000); await responder(sock,msg.key.remoteJid,msg,`Sua habilidade ainda tá carregando... ⏳\nEspera ${Math.ceil(s/60)} min pra usar de novo.`); return; }
  const h=HABS[u.classe]; u.ultimaHabilidade=agora;
  if(u.classe==='mago'){ r.save(id,u); r.addXP(id,30); await responder(sock,msg.key.remoteJid,msg,`${h.txt}\n\n✨ *${h.nome}* — +30 XP`); return; }
  if(u.classe==='ladino'||u.classe==='assassino'){
    if(Math.random()<0.5){ r.creditar(u,40); r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`${h.txt}\n\n💰 *${h.nome}* — você achou 40 moedas!`); }
    else { r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`${h.txt}\n\nDessa vez não tinha nada pra roubar... 😅`); }
    return;
  }
  r.creditar(u,25); r.save(id,u); r.addXP(id,10);
  await responder(sock,msg.key.remoteJid,msg,`${h.txt}\n\n✨ *${h.nome}* — +25 moedas e +10 XP`); } };
