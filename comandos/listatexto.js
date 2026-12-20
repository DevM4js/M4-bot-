// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'listatexto',aliases:[],description:'Transforma itens separados por vírgula em lista numerada',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$listatexto arroz, feijao, carne');
const itens=t.split(/[,;]/).map(s=>s.trim()).filter(Boolean);
if(itens.length<2) return responder(sock,jid,msg,'Separa os itens com vírgula. Ex.: $listatexto arroz, feijao, carne');
return responder(sock,jid,msg,'📋 *LISTA*\n\n'+itens.map((x,i)=>(i+1)+'. '+x).join('\n'));
 } };
