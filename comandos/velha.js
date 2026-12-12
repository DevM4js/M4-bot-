// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const jogos={};
function tabuleiro(t){ return `${t[0]} | ${t[1]} | ${t[2]}\n---------\n${t[3]} | ${t[4]} | ${t[5]}\n---------\n${t[6]} | ${t[7]} | ${t[8]}`; }
function vencedor(t){ const l=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; for(const [a,b,c] of l){ if(t[a]!=='⬜'&&t[a]===t[b]&&t[b]===t[c]) return t[a]; } return null; }
module.exports={name:'velha',aliases:['jogodavelha','tictactoe'],description:'Jogo da velha contra o bot (voce e o ❌)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const n=parseInt(args[0]);
  if(!jogos[jid]){ jogos[jid]=Array(9).fill('⬜'); await responder(sock,jid,msg,`⭕ *JOGO DA VELHA*\n\nVoce e o ❌, o bot e o ⭕.\n${tabuleiro(jogos[jid])}\n\nJogue com: $velha <1-9>`); return; }
  const t=jogos[jid];
  if(!n||n<1||n>9||t[n-1]!=='⬜'){ await responder(sock,jid,msg,'Jogada invalida. Use $velha <1-9> numa casa vazia (⬜).'); return; }
  t[n-1]='❌';
  let v=vencedor(t); if(v){ delete jogos[jid]; await responder(sock,jid,msg,`🎉 *VOCE GANHOU!*\n\n${tabuleiro(t)}`); return; }
  if(!t.includes('⬜')){ delete jogos[jid]; await responder(sock,jid,msg,`🤝 *EMPATE!*\n\n${tabuleiro(t)}`); return; }
  const livres=t.map((x,i)=>x==='⬜'?i:-1).filter(i=>i>=0); t[livres[Math.floor(Math.random()*livres.length)]]='⭕';
  v=vencedor(t); if(v){ delete jogos[jid]; await responder(sock,jid,msg,`🤖 *O BOT GANHOU!*\n\n${tabuleiro(t)}\n\nManda $velha para jogar de novo.`); return; }
  if(!t.includes('⬜')){ delete jogos[jid]; await responder(sock,jid,msg,`🤝 *EMPATE!*\n\n${tabuleiro(t)}`); return; }
  await responder(sock,jid,msg,`⭕ *JOGO DA VELHA*\n\n${tabuleiro(t)}\n\nSua vez: $velha <1-9>`); } };
