// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ttp <texto>: texto vira figurinha, gerado no próprio bot
// (sem site externo: o dummyimage caía e o comando morria).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { makeSticker } = require('../utils/sticker');
const { tela } = require('../utils/futebol');
function quadro(texto) {
  const t = tela(512, 512);
  t.ret(0, 0, 512, 512, [37, 211, 102]);
  const palavras = texto.toUpperCase().split(/\s+/).filter(Boolean);
  const linhas = [];
  let atual = '';
  for (const p of palavras) {
    if ((atual + ' ' + p).trim().length > 12 && atual) { linhas.push(atual); atual = p; }
    else atual = (atual + ' ' + p).trim();
  }
  if (atual) linhas.push(atual);
  const maior = Math.max(...linhas.map(l => l.length), 1);
  const escala = Math.max(4, Math.min(11, Math.floor(470 / (maior * 6))));
  const alturaLinha = escala * 9;
  let y = Math.round((512 - linhas.length * alturaLinha) / 2);
  for (const linha of linhas.slice(0, 6)) { t.textoCentro(linha, y, escala, [255, 255, 255]); y += alturaLinha; }
  return t.png();
}
module.exports = { name:'ttp', aliases:['textosticker','figtexto'], description:'Texto vira figurinha (gratis, sem API)',
 async run(sock,msg,args){ const txt=args.join(' ').trim().slice(0,60);
  if(!txt){ await responder(sock,msg.key.remoteJid,msg,'Use: $ttp <texto>\nEx: $ttp Bom dia'); return; }
  await responder(sock,msg.key.remoteJid,msg,vida.esperaFigurinha());
  try{ const ok=await makeSticker(sock,msg.key.remoteJid,quadro(txt),msg);
   if(!ok) throw new Error('sticker');
  }catch(e){ console.log('❌ $ttp: '+(e&&e.message||e)); await responder(sock,msg.key.remoteJid,msg,vida.erro('criar a figurinha de texto agora.')); } } };
