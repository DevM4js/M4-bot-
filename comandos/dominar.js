// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const frases=['{{eu}} dominou {{alvo}} por completo, {{alvo}} obedecendo a cada ordem... 😏⛓️', '{{eu}} segurou {{alvo}} firme e mostrou quem manda... 😈', '{{eu}} dominou {{alvo}} com olhar firme e voz de comando... 🔥'];
module.exports={name:'dominar',aliases:['dom', 'dominacao'],description:'+18 Interacao adulta entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'dominar')) return; const alvo=args[0]; if(!alvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\nUse: $dominar @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Voce');
  await enviarGif18(sock,msg,'domination',texto,'waifu'); } };
