// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases=["{{eu}} deixou um chupão bem marcado em {{alvo}}... 😏","{{eu}} chupou o pescoço de {{alvo}} até deixar marca, pra todo mundo saber de quem é... 🔥"];
module.exports={name:'chupao',aliases:[],description:'+18 Deixa um chupão na pessoa (+18, VIP) (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'chupao')) return; const alvoInfo=await resolverAlvo(sock,msg,args); const alvo=alvoInfo.texto; if(!alvoInfo.temAlvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — só para maiores de 18 anos, com consentimento.*\n\nUse: $chupao @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Você');
  await enviarGif18(sock,msg,'chupao',texto,null,alvoInfo.mentions); } };
