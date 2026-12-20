// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'ditadurabrasil',aliases:[],description:'Ditadura militar no Brasil (1964–1985)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇧🇷 *DITADURA MILITAR (1964–1985)*\n\nGolpe de 31/3/1964 derrubou o presidente João Goulart; militares governaram por 21 anos.\nAtos Institucionais (AI-5, 1968, o mais duro) fecharam Congresso, cassaram mandatos e censuraram imprensa/arte.\nHouve perseguição, prisão, tortura e mortes de opositores; também obras e crescimento no "milagre econômico" (1968–73), com concentração de renda.\nAbertura lenta nos anos 1970; Lei da Anistia (1979); eleições diretas pra presidente só em 1989, após a Constituição de 1988.');
 } };
