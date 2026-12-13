// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases=['{{eu}} deixou {{alvo}} cavalgar por cima, com tudo... 😏🔥', '{{eu}} segurou a cintura de {{alvo}} enquanto {{alvo}} cavalgava sem parar... 😈', '{{eu}} e {{alvo}} se entregaram, {{alvo}} por cima ditando o ritmo... 🔥'];
module.exports={name:'cavalgar',aliases:['cowgirl'],description:'+18 Interacao adulta entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'cavalgar')) return; const alvoInfo=await resolverAlvo(sock,msg,args); const alvo=alvoInfo.texto; if(!alvoInfo.temAlvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\nUse: $cavalgar @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Voce');
  await enviarGif18(sock,msg,'cowgirl',texto,'waifu',alvoInfo.mentions); } };
