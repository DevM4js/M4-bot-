// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'tiposclima',aliases:[],description:'Tipos de clima do Brasil',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🌦️ *CLIMAS DO BRASIL*\n\n*Equatorial*: quente e chuvoso o ano todo (Amazônia).\n*Tropical*: quente, com estação seca e chuvosa (Centro-Oeste, parte do Sudeste/Nordeste).\n*Semiárido*: quente e seco, chuvas escassas (sertão nordestino).\n*Tropical de altitude*: mais ameno nas serras do Sudeste.\n*Subtropical*: estações bem marcadas e geada no inverno (Sul).\n*Litorâneo úmido*: chuva bem distribuída no litoral do Nordeste/Sudeste.');
 } };
