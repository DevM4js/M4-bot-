// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGif18 } = require('../utils/nsfw');
const { travaVip18 } = require('../utils/grupo');
const { resolverAlvo } = require('../utils/mencao');
const frases=['{{eu}} fez oral em {{alvo}} devagar, deixando {{alvo}} louco de tesao... 😏', '{{eu}} ajoelhou e fez oral em {{alvo}} ate {{alvo}} gemer alto... 😈', '{{eu}} e {{alvo}} trocaram oral sem pressa, curtindo cada segundo... 🔥'];
module.exports={name:'oral',aliases:[],description:'+18 Interacao adulta entre maiores de 18 anos, com consentimento (GIF)',
 async run(sock,msg,args){ if (await travaVip18(sock, msg, 'oral')) return; const alvoInfo=await resolverAlvo(sock,msg,args); const alvo=alvoInfo.texto; if(!alvoInfo.temAlvo){ await responder(sock,msg.key.remoteJid,msg,'🔞 *+18 — so para maiores de 18 anos, com consentimento.*\n\nUse: $oral @pessoa'); return; }
  const texto=frases[Math.floor(Math.random()*frases.length)].replaceAll('{{alvo}}',alvo).replaceAll('{{eu}}',msg.pushName||'Voce');
  await enviarGif18(sock,msg,'oral',texto,'blowjob',alvoInfo.mentions); } };
