// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'prefixossufixos',aliases:[],description:'Prefixos e sufixos e seus sentidos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *PREFIXOS E SUFIXOS*\n\n*re-* repetição: refazer, reler\n*des-* negação/oposto: desfazer, desleal\n*in-/im-* negação: incapaz, impossível\n*anti-* contra: antivírus, antissocial\n*pré-* antes: pré-vestibular, prever\n*pós-* depois: pós-graduação\n*-mente* modo: rapidamente, felizmente\n*-ção* ação/resultado: criação, educação\n*-dor* quem faz: trabalhador, jogador\n*-inho/-inha* diminutivo/afeto: casinha, amorzinho');
 } };
