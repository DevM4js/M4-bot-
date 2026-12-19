// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $bemvindo unificado: on/off, foto1/foto2/foto3, texto e a junção
// foto+texto (pessoa marcada dentro do texto). Lógica em utils/bemvindo.
const wb=require('../utils/bemvindo');
module.exports={name:'bemvindo',aliases:['welcome','bem-vindo'],description:'Boas-vindas: on/off, foto1/foto2/foto3, texto (ADM do grupo)',
 async run(sock,msg,args){ await wb.comandoConfig(sock,msg,args||[],'bemvindo'); } };
