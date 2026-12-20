// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'fotossintese',aliases:[],description:'Fotossíntese: equação e explicação',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🌱 *FOTOSSÍNTESE*\n\n6 CO₂ + 6 H₂O + luz → C₆H₁₂O₆ (glicose) + 6 O₂\nA planta usa luz do Sol, água e gás carbônico pra fabricar o próprio alimento (glicose) e libera oxigênio.\nAcontece nos cloroplastos, graças à clorofila (pigmento verde).\n_É a base de quase toda a vida: o oxigênio que respiramos vem daí (muito dele, de algas no oceano)._');
 } };
