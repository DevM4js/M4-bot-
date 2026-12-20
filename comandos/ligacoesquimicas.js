// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'ligacoesquimicas',aliases:[],description:'Ligações iônica, covalente e metálica',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'⚛️ *LIGAÇÕES QUÍMICAS*\n\n*Iônica*: metal doa elétron pro não metal (NaCl, sal de cozinha). Forma cristais, conduz dissolvida/fundida.\n*Covalente*: átomos compartilham elétrons (H₂O, CO₂, CH₄). Moléculas.\n*Metálica*: "mar de elétrons" entre metais — explica brilho, condução de calor/eletricidade e maleabilidade.\n_Regra do octeto: átomos tendem a ficar com 8 elétrons na última camada (como os gases nobres)._');
 } };
