// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const jogos={};
function mostra(b){ let s='1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣\n'; for(let l=0;l<6;l++){ s+=b[l].map(c=>c===' '? '⚪':c).join(' ')+'\n'; } return s; }
function ganhou(b,p){ for(let l=0;l<6;l++) for(let c=0;c<7;c++){ if(b[l][c]!==p) continue;
  if(c+3<7&&b[l][c+1]===p&&b[l][c+2]===p&&b[l][c+3]===p) return true;
  if(l+3<6&&b[l+1][c]===p&&b[l+2][c]===p&&b[l+3][c]===p) return true;
  if(l+3<6&&c+3<7&&b[l+1][c+1]===p&&b[l+2][c+2]===p&&b[l+3][c+3]===p) return true;
  if(l+3<6&&c-3>=0&&b[l+1][c-1]===p&&b[l+2][c-2]===p&&b[l+3][c-3]===p) return true; } return false; }
function jogar(b,col,p){ for(let l=5;l>=0;l--){ if(b[l][col]===' '){ b[l][col]=p; return true; } } return false; }
module.exports={name:'lig4',aliases:['connect4','liga4'],description:'Liga 4 contra o bot (voce e o 🔴)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const col=parseInt(args[0]);
  if(!jogos[jid]){ jogos[jid]=Array.from({length:6},()=>Array(7).fill(' ')); await responder(sock,jid,msg,`🔴 *LIGA 4*\n\nVoce e o 🔴, o bot e o 🟡. Facam 4 em linha!\n${mostra(jogos[jid])}\nJogue com: $lig4 <1-7>`); return; }
  const b=jogos[jid];
  if(!col||col<1||col>7||!jogar(b,col-1,'🔴')){ await responder(sock,jid,msg,'Jogada invalida. Use $lig4 <1-7> numa coluna com espaco.'); return; }
  if(ganhou(b,'🔴')){ delete jogos[jid]; await responder(sock,jid,msg,`🎉 *VOCE GANHOU O LIGA 4!*\n\n${mostra(b)}`); return; }
  let livres=[]; for(let c=0;c<7;c++) if(b[0][c]===' ') livres.push(c);
  if(!livres.length){ delete jogos[jid]; await responder(sock,jid,msg,`🤝 *EMPATE!*\n\n${mostra(b)}`); return; }
  jogar(b,livres[Math.floor(Math.random()*livres.length)],'🟡');
  if(ganhou(b,'🟡')){ delete jogos[jid]; await responder(sock,jid,msg,`🤖 *O BOT GANHOU!*\n\n${mostra(b)}\n\nManda $lig4 para jogar de novo.`); return; }
  await responder(sock,jid,msg,`🔴 *LIGA 4*\n\n${mostra(b)}\nSua vez: $lig4 <1-7>`); } };
