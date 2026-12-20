// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'calorimetria',aliases:[],description:'Calor sensível Q = m·c·ΔT',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$calorimetria 100 1 50');
const [m,c,dt]=args.map(x=>Number(String(x).replace(',','.')));
if(!(m>0)||!(c>0)||!isFinite(dt)) return responder(sock,jid,msg,'📌 Use: $calorimetria <massa g> <calor específico cal/g°C> <variação °C>\nÁgua: c = 1. Ex.: $calorimetria 100 1 50');
const q=m*c*dt;
return responder(sock,jid,msg,'🌡️ *CALOR SENSÍVEL (Q = m·c·ΔT)*\n\nQ = '+m+' × '+c+' × '+dt+' = *'+q.toLocaleString('pt-BR')+' cal* ('+(q*4.186).toLocaleString('pt-BR',{maximumFractionDigits:0})+' J)');
 } };
