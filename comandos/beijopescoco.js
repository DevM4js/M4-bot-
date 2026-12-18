// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases=["{{eu}} beijou o pescoço de {{alvo}} devagar, deixando a pele arrepiada... 😏🔥","{{eu}} mordeu de leve o pescoço de {{alvo}} entre beijos quentes... 😈"];
module.exports={name:'beijopescoco',aliases:[],description:'+18 Beija o pescoço da pessoa (+18, VIP) (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'beijopescoco')) return; const alvoInfo=await resolverAlvo(sock,msg,args); const alvo=alvoInfo.texto; if(!alvoInfo.temAlvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n\nUse: $beijopescoco @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Você');
  await enviarGif18(sock,msg,'beijopescoco',texto,null,alvoInfo.mentions); } };
