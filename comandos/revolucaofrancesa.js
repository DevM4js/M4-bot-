// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'revolucaofrancesa',aliases:[],description:'Revolução Francesa (1789) resumida',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇫🇷 *REVOLUÇÃO FRANCESA*\n\nFrança falida, rei Luís XVI com poder absoluto e privilégios pra nobreza/clero.\n1789: queda da Bastilha (14 de julho) e Declaração dos Direitos do Homem e do Cidadão.\nLema: *Liberdade, Igualdade, Fraternidade*.\nFim dos privilégios feudais; rei executado em 1793; período do Terror; Napoleão assume em 1799.\n_Espalhou ideias de cidadania e direitos que influenciam constituições até hoje._');
 } };
