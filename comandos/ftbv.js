// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ftbv: marca foto/GIF/vídeo curto e vira a mídia do bem-vindo.
// $ftbv remover apaga. Só ADM do grupo ou dono, sem precisar de link.
const wb=require('../utils/bemvindo');
module.exports={name:'ftbv',aliases:['fotobemvindo','fotobv'],description:'Foto/GIF do bem-vindo (marque a mídia, ADM)',
 async run(sock,msg,args){ await wb.comandoMidia(sock,msg,args||[],'bemvindo'); } };
