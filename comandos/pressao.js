// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $pressao 120/80: classifica a pressao arterial.
const { responder } = require('../utils/header');
module.exports = { name: 'pressao', aliases: ['pressaoarterial','medirpressao'], description: 'Classifica a pressao: $pressao 120/80',
 async run(sock, msg, args) {
  const texto = args.join(' ');
  const m = texto.match(/(\d{2,3})\s*[\/x ]\s*(\d{2,3})/);
  if (!m) { await responder(sock, msg.key.remoteJid, msg, '🩺 *PRESSÃO ARTERIAL*\n━━━━━━━━━━━━━━━\nUse: $pressao 120/80\n(o primeiro número é a máxima, o segundo a mínima)'); return; }
  const sis = Number(m[1]), dia = Number(m[2]);
  let classe, emoji;
  if (sis >= 180 || dia >= 120) { classe = 'CRISE hipertensiva — procura atendimento agora!'; emoji = '🚨'; }
  else if (sis >= 140 || dia >= 90) { classe = 'Hipertensão estágio 2'; emoji = '🔴'; }
  else if (sis >= 130 || dia >= 85) { classe = 'Hipertensão estágio 1'; emoji = '🟠'; }
  else if (sis >= 120 || dia >= 80) { classe = 'Pré-hipertensão (fica de olho)'; emoji = '🟡'; }
  else if (sis < 90 || dia < 60) { classe = 'Pressão baixa (hipotensão)'; emoji = '🔵'; }
  else { classe = 'Normal'; emoji = '🟢'; }
  await responder(sock, msg.key.remoteJid, msg, `🩺 *PRESSÃO ${sis}/${dia}*\n━━━━━━━━━━━━━━━\n${emoji} *${classe}*\n━━━━━━━━━━━━━━━\nReferência geral (diretriz brasileira). Uma medida sozinha não fecha diagnóstico: mede sentado, descansado, e conversa com um médico se repetir alterada.`);
 } };
