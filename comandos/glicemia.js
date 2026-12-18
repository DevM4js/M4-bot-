// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $glicemia <valor> [jejum|pos]: classifica a glicose no sangue.
const { responder } = require('../utils/header');
module.exports = { name: 'glicemia', aliases: ['glicose','acucarnosangue'], description: 'Classifica a glicemia: $glicemia 95 jejum',
 async run(sock, msg, args) {
  const valor = parseFloat(String(args[0] || '').replace(',', '.'));
  const pos = /pos|depois|refeicao|refeição/i.test(args.slice(1).join(' '));
  if (!(valor > 0)) { await responder(sock, msg.key.remoteJid, msg, '🩸 *GLICEMIA*\n━━━━━━━━━━━━━━━\nUse: $glicemia <valor> [jejum ou pos]\nEx: $glicemia 95 jejum\nEx: $glicemia 160 pos (2h depois de comer)'); return; }
  let classe, emoji;
  if (valor < 70) { classe = 'Hipoglicemia (açúcar baixo) — come algo com açúcar e procura orientação'; emoji = '🚨'; }
  else if (pos) {
    if (valor < 140) { classe = 'Normal após a refeição'; emoji = '🟢'; }
    else if (valor < 200) { classe = 'Pré-diabetes (intolerância à glicose)'; emoji = '🟡'; }
    else { classe = 'Faixa de diabetes'; emoji = '🔴'; }
  } else {
    if (valor < 100) { classe = 'Normal em jejum'; emoji = '🟢'; }
    else if (valor < 126) { classe = 'Pré-diabetes (glicemia de jejum alterada)'; emoji = '🟡'; }
    else { classe = 'Faixa de diabetes'; emoji = '🔴'; }
  }
  await responder(sock, msg.key.remoteJid, msg, `🩸 *GLICEMIA ${valor} mg/dL* (${pos ? 'pós-refeição' : 'jejum'})\n━━━━━━━━━━━━━━━\n${emoji} *${classe}*\n━━━━━━━━━━━━━━━\nReferência geral. Diagnóstico de diabetes precisa de exame de laboratório repetido — conversa com um médico.`);
 } };
