// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'paronimos',aliases:[],description:'Palavras parecidas que confundem (parônimos)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *PARÔNIMOS*\n\n*eminente* (importante) × *iminente* (prestes a acontecer)\n*ratificar* (confirmar) × *retificar* (corrigir)\n*descrição* (descrever) × *discrição* (reserva)\n*flagrante* (no ato) × *fragrante* (cheiroso)\n*infligir* (aplicar pena) × *infringir* (desrespeitar lei)\n*tráfego* (trânsito) × *tráfico* (comércio ilegal)\n*cavaleiro* (quem monta) × *cavalheiro* (educado)\n*sustar* (interromper) × *suster* (segurar)');
 } };
