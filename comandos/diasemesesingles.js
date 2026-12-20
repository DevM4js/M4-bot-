// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'diasemesesingles',aliases:[],description:'Vocabulário de dias e meses em inglês',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *DIAS E MESES EM INGLÊS*\n\n• segunda = Monday\n• terça = Tuesday\n• quarta = Wednesday\n• quinta = Thursday\n• sexta = Friday\n• sábado = Saturday\n• domingo = Sunday\n• janeiro = January\n• fevereiro = February\n• março = March\n• abril = April\n• maio = May\n• junho = June\n• julho = July\n• agosto = August\n• setembro = September\n• outubro = October\n• novembro = November\n• dezembro = December');
 } };
