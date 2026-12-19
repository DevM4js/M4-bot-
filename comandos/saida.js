// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $saida unificado, espelho do $bemvindo: on/off, foto1/foto2/foto3,
// texto e a junção foto+texto. Lógica em utils/bemvindo.
const wb=require('../utils/bemvindo');
module.exports={name:'saida',aliases:['bye','despedida','adeus','saída'],description:'Saída: on/off, foto1/foto2/foto3, texto (ADM do grupo)',
 async run(sock,msg,args){ await wb.comandoConfig(sock,msg,args||[],'saida'); } };
