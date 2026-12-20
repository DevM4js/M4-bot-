// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'digrafos',aliases:[],description:'Dígrafos: duas letras, um som',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'✏️ *DÍGRAFOS*\n\nch (chave) · lh (palha) · nh (ninho)\nrr (carro) · ss (passo)\nqu (quero) · gu (guerra) — u mudo\nsc (nascer) · sç (nasço) · xc (exceção)\nam/em/im/om/um e an/en/in/on/un no fim de sílaba (campo, tempo, canto)\n_Dígrafo = 2 letras pra 1 som. Não confundir com encontro consonantal (pr, bl = 2 sons)._');
 } };
