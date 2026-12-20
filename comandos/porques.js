// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'porques',aliases:[],description:'Porque, por que, porquê ou por quê?',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *OS PORQUÊS*\n\n*porque* (junto, sem acento) = resposta/causa: Não fui porque choveu.\n*por que* (separado) = pergunta: Por que você faltou? (= por qual motivo)\n*por quê* (separado, com acento) = fim de frase: Você faltou por quê?\n*porquê* (junto, com acento) = substantivo, o motivo: Quero saber o porquê.\n_Macete: perguntou no meio = por que; perguntou no fim = por quê; respondeu = porque; "o" antes = porquê._');
 } };
