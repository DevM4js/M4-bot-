// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'formatacaoabnt',aliases:[],description:'Formatação ABNT resumida pra trabalho',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'📄 *FORMATAÇÃO ABNT (resumo)*\n\nPapel A4; margens: superior/esquerda 3 cm, inferior/direita 2 cm.\nFonte Arial ou Times New Roman, tamanho 12 (citações longas e notas: 10).\nEspaçamento 1,5 entre linhas; alinhamento justificado.\nNumeração de páginas no canto superior direito, a partir da introdução.\nEstrutura: capa → folha de rosto → sumário → introdução → desenvolvimento → conclusão → referências.\n_Confira sempre o manual da sua escola/faculdade: pode ter adaptações._');
 } };
