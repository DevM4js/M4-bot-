// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'revolucaoindustrial',aliases:[],description:'Revolução Industrial resumida',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🏭 *REVOLUÇÃO INDUSTRIAL*\n\nComeçou na Inglaterra (séc. XVIII): máquina a vapor, tear mecânico, carvão e ferro.\nProdução saiu da oficina artesanal pra fábrica, com operários assalariados e jornadas longas.\nCidades cresceram rápido (urbanização), surgiram sindicatos e leis trabalhistas com o tempo.\n2ª fase (séc. XIX): eletricidade, petróleo, aço, telefone, automóvel.\n_Mudou trabalho, consumo e o planeta — inclusive o início das emissões em massa de CO₂._');
 } };
