// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'camadasatmosfera',aliases:[],description:'Camadas da atmosfera da Terra',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🌤️ *CAMADAS DA ATMOSFERA*\n\n*Troposfera* (0–12 km): onde vivemos; aqui acontece o tempo (chuva, vento).\n*Estratosfera* (12–50 km): camada de ozônio, que filtra o ultravioleta.\n*Mesosfera* (50–85 km): onde a maioria dos meteoros queima.\n*Termosfera* (85–600 km): auroras e a Estação Espacial Internacional (ISS).\n*Exosfera* (600 km+): transição pro espaço; satélites orbitam aqui e acima.');
 } };
