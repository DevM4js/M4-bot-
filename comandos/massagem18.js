// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases=["{{eu}} fez uma massagem bem sensual em {{alvo}}, com óleo e tudo... 😏","As mãos de {{eu}} passearam pelo corpo de {{alvo}} na massagem... 🔥"];
module.exports={name:'massagem18',aliases:[],description:'+18 Massagem sensual na pessoa (+18, VIP) (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'massagem18')) return; const alvoInfo=await resolverAlvo(sock,msg,args); const alvo=alvoInfo.texto; if(!alvoInfo.temAlvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n\nUse: $massagem18 @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Você');
  await enviarGif18(sock,msg,'massagem18',texto,null,alvoInfo.mentions); } };
