// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const palavras=['GATO','CASA','LIVRO','MESA','FLOR','SOL','LUA','MAR','PAO','OVO','AZUL','ROSA','FOGO','AGUA','TERRA','VENTO','NOITE','DIA','REI','PAZ','AMOR','VIDA','BOLA','RUA','CEU'];
const jogos={};
module.exports={name:'wordle',aliases:['palavra5'],description:'Adivinhe a palavra de 5 letras em 6 tentativas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const palpite=(args[0]||'').toUpperCase();
  if(!jogos[jid]){ jogos[jid]={palavra:palavras[Math.floor(Math.random()*palavras.length)],tent:[]}; await responder(sock,jid,msg,`🟩 *WORDLE*\n\nAdivinhe a palavra de 5 letras em 6 tentativas!\n🟩 = letra certa no lugar certo\n🟨 = letra certa no lugar errado\n⬜ = letra errada\n\nChute com: $wordle <palavra>`); return; }
  const j=jogos[jid];
  if(palpite.length!==5||!/^[A-Z]+$/.test(palpite)){ await responder(sock,jid,msg,'A palavra tem que ter 5 letras. Ex: $wordle GATO'); return; }
  let linha=''; for(let i=0;i<5;i++){ if(palpite[i]===j.palavra[i]) linha+='🟩'; else if(j.palavra.includes(palpite[i])) linha+='🟨'; else linha+='⬜'; }
  j.tent.push(palpite+' '+linha);
  if(palpite===j.palavra){ delete jogos[jid]; await responder(sock,jid,msg,`🎉 *VOCE ACERTOU!*\n\nA palavra era: *${j.palavra}*\nTentativas: ${j.tent.length}/6\n\nManda $wordle para jogar de novo.`); return; }
  if(j.tent.length>=6){ delete jogos[jid]; await responder(sock,jid,msg,`💀 *VOCE PERDEU!*\n\nA palavra era: *${j.palavra}*\n\nManda $wordle para tentar de novo.`); return; }
  await responder(sock,jid,msg,`🟩 *WORDLE* (${j.tent.length}/6)\n\n${j.tent.join('\n')}\n\nChute com: $wordle <palavra>`); } };
