// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'independenciabrasil',aliases:[],description:'Independência do Brasil (1822)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇧🇷 *INDEPENDÊNCIA DO BRASIL*\n\nEm 1808 a corte portuguesa fugiu de Napoleão e veio pro Rio, elevando o Brasil a Reino Unido (1815).\nQuando D. João VI voltou a Portugal (1821), as Cortes queriam rebaixar o Brasil a colônia de novo.\nD. Pedro ficou (Dia do Fico, 9/1/1822) e, pressionado, proclamou a Independência em *7 de setembro de 1822*, às margens do riacho Ipiranga (SP): o famoso "Independência ou Morte!".\n_O Brasil virou monarquia (Império), diferente dos vizinhos que viraram repúblicas._');
 } };
