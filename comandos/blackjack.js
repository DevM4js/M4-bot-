// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const jogos={};
function carta(){ const v=['A','2','3','4','5','6','7','8','9','10','J','Q','K']; const n=['♠️','♥️','♦️','♣️']; return v[Math.floor(Math.random()*v.length)]+n[Math.floor(Math.random()*n.length)]; }
function valor(mao){ let t=0, ases=0; for(const c of mao){ const v=c.slice(0,-2); if(v==='A'){ ases++; t+=11; } else if(['J','Q','K'].includes(v)) t+=10; else t+=parseInt(v); } while(t>21&&ases>0){ t-=10; ases--; } return t; }
module.exports={name:'blackjack',aliases:['bj','21'],description:'Blackjack 21 contra o bot',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const sub=(args[0]||'').toLowerCase();
  if(!jogos[jid]||sub==='novo'){ jogos[jid]={voce:[carta(),carta()],bot:[carta(),carta()]}; const j=jogos[jid];
   await responder(sock,jid,msg,`🃏 *BLACKJACK*\n\nSuas cartas: ${j.voce.join(' ')} = *${valor(j.voce)}*\nCarta do bot: ${j.bot[0]} + ❓\n\n$blackjack pedir | $blackjack parar`); return; }
  const j=jogos[jid];
  if(sub==='pedir'){ j.voce.push(carta()); const v=valor(j.voce);
   if(v>21){ delete jogos[jid]; await responder(sock,jid,msg,`💥 *ESTOUROU!*\n\nSuas cartas: ${j.voce.join(' ')} = *${v}*\nO bot levou essa 🤖 Manda $blackjack pra revanche!`); return; }
   await responder(sock,jid,msg,`🃏 *BLACKJACK*\n\nSuas cartas: ${j.voce.join(' ')} = *${v}*\nCarta do bot: ${j.bot[0]} + ❓\n\n$blackjack pedir | $blackjack parar`); return; }
  if(sub==='parar'){ while(valor(j.bot)<17) j.bot.push(carta()); const vb=valor(j.bot), vv=valor(j.voce); delete jogos[jid];
   const res=vb>21?'🎉 O BOT ESTOUROU! VOCE GANHOU!':(vv>vb?'🎉 VOCE GANHOU!':(vv<vb?'🤖 O BOT GANHOU!':'🤝 EMPATE!'));
   await responder(sock,jid,msg,`🃏 *BLACKJACK — FIM*\n\nSuas cartas: ${j.voce.join(' ')} = *${vv}*\nCartas do bot: ${j.bot.join(' ')} = *${vb}*\n\n${res}\n\nManda $blackjack para jogar de novo.`); return; }
  await responder(sock,jid,msg,'Use: $blackjack pedir | $blackjack parar | $blackjack novo'); } };
