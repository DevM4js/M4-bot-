// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const frases=['{{eu}} lambeu {{alvo}} inteiro, do pescoco ate embaixo... 😏👅', '{{eu}} lambeu {{alvo}} devagar, deixando {{alvo}} arrepiado... 😈', '{{eu}} e {{alvo}} se lamberam sem pressa, curtindo cada segundo... 🔥'];
module.exports={name:'lamber',aliases:['lambida'],description:'+18 Interacao adulta entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'lamber')) return; const alvo=args[0]; if(!alvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\nUse: $lamber @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Voce');
  await enviarGif18(sock,msg,'lick',texto,'neko'); } };
