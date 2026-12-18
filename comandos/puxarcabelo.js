// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases=["{{eu}} puxou o cabelo de {{alvo}} com firmeza, do jeitinho que {{alvo}} gosta... 😈","{{eu}} segurou {{alvo}} pelo cabelo e puxou pra perto... 🔥"];
module.exports={name:'puxarcabelo',aliases:[],description:'+18 Puxa o cabelo da pessoa (+18, VIP) (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'puxarcabelo')) return; const alvoInfo=await resolverAlvo(sock,msg,args); const alvo=alvoInfo.texto; if(!alvoInfo.temAlvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n\nUse: $puxarcabelo @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Você');
  await enviarGif18(sock,msg,'puxarcabelo',texto,null,alvoInfo.mentions); } };
