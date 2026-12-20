// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'biomasbrasil',aliases:[],description:'Os 6 biomas brasileiros',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🌳 *BIOMAS DO BRASIL*\n\n*Amazônia*: maior floresta tropical do mundo, rio Amazonas.\n*Cerrado*: savana brasileira, árvores tortas, berço de nascentes.\n*Caatinga*: só existe no Brasil; seca, cactos e arbustos.\n*Mata Atlântica*: floresta costeira, muito devastada e riquíssima em espécies.\n*Pampa*: campos do sul (RS), pecuária.\n*Pantanal*: maior planície alagável do planeta, onças e jacarés.');
 } };
