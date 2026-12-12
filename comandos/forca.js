// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const palavras=[['BRASIL','pais'],['COMPUTADOR','aparelho'],['GIRAFA','animal'],['PIZZA','comida'],['FUTEBOL','esporte'],['GUITARRA','instrumento'],['AVIAO','transporte'],['BIBLIOTECA','lugar'],['CHOCOLATE','doce'],['TELEFONE','aparelho'],['MONTANHA','natureza'],['CACHORRO','animal']];
const jogos={};
module.exports={name:'forca',aliases:['hangman'],description:'Jogo da forca (adivinhe a palavra)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const letra=(args[0]||'').toUpperCase();
  if(!jogos[jid]){ const [p,dica]=palavras[Math.floor(Math.random()*palavras.length)]; jogos[jid]={palavra:p,dica:dica,certas:new Set(),erradas:new Set()}; await responder(sock,jid,msg,`🎯 *JOGO DA FORCA*\n\nDica: ${dica}\nPalavra: ${'_ '.repeat(p.length)}\nErros: 0/6\n\nChute uma letra: $forca <letra>`); return; }
  const j=jogos[jid];
  if(!/^[A-Z]$/.test(letra)){ await responder(sock,jid,msg,'Use: $forca <uma letra>'); return; }
  if(j.certas.has(letra)||j.erradas.has(letra)){ await responder(sock,jid,msg,'Voce ja tentou a letra '+letra+'.'); return; }
  if(j.palavra.includes(letra)) j.certas.add(letra); else j.erradas.add(letra);
  const vis=j.palavra.split('').map(l=>j.certas.has(l)?l:'_').join(' ');
  if(!vis.includes('_')){ delete jogos[jid]; await responder(sock,jid,msg,`🎉 *VOCE ACERTOU!*\n\nA palavra era: *${j.palavra}*\nErros: ${j.erradas.size}\n\nManda $forca para jogar de novo.`); return; }
  if(j.erradas.size>=6){ delete jogos[jid]; await responder(sock,jid,msg,`💀 *VOCE PERDEU!*\n\nA palavra era: *${j.palavra}*\n\nManda $forca para tentar de novo.`); return; }
  await responder(sock,jid,msg,`🎯 *JOGO DA FORCA*\n\nDica: ${j.dica}\nPalavra: ${vis}\nErros: ${j.erradas.size}/6 (${[...j.erradas].join(', ')||'nenhum'})\n\nChute uma letra: $forca <letra>`); } };
