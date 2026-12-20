// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'tecnicasdeestudo',aliases:[],description:'Técnicas de estudo que funcionam de verdade',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧠 *TÉCNICAS DE ESTUDO*\n\n*Recordação ativa*: feche o material e tente lembrar/responder questões. É a que mais funciona.\n*Revisão espaçada*: revisar em 1, 3, 7, 15, 30 dias ($revisaoespacada).\n*Método Feynman*: explique o tema como se fosse pra uma criança; onde travar, volte e estude.\n*Pomodoro*: 50 min de foco total + 10 de pausa (celular longe).\n*Questões antigas*: prova passada mostra o estilo da banca.\n_Reler e grifar texto dá sensação de aprendizado, mas fixa pouco sozinho._');
 } };
