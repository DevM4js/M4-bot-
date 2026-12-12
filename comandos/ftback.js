// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ftback: marca foto/GIF/vídeo curto e vira a mídia da saída.
// $ftback remover apaga. Só ADM do grupo ou dono, sem precisar de link.
const wb=require('../utils/bemvindo');
module.exports={name:'ftback',aliases:['fotosaida','ftsaida'],description:'Foto/GIF da saída (marque a mídia, ADM)',
 async run(sock,msg,args){ await wb.comandoMidia(sock,msg,args||[],'saida'); } };
