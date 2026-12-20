// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'separacaomisturas',aliases:[],description:'Métodos de separação de misturas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'⚗️ *SEPARAÇÃO DE MISTURAS*\n\n*Filtração*: sólido que não dissolve + líquido (coador de café).\n*Decantação*: deixar assentar e escorrer (água + areia).\n*Destilação*: separar líquidos por ponto de ebulição (álcool da água).\n*Evaporação*: recuperar o sólido dissolvido (sal da água do mar).\n*Peneiração*: sólidos de tamanhos diferentes.\n*Separação magnética*: ímã tira ferro/limalha.\n*Catação*: separar na mão (feijão de pedrinhas).');
 } };
