// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textonordestino",aliases:["nordestinofala"],description:"Traduz o texto pro nordestinês",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`🌵 *NORDESTINÊS*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textonordestino Que legal amigo vamos comer`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const dic={'amigo':'cabra','amiga':'menina','oi':'eita, oi','muito':'muito da conta','legal':'arretado','bom':'massa','vamos':'bora','comida':'um baião de dois','comer':'encher o bucho','rápido':'ligeiro','rapido':'ligeiro','dinheiro':'uns conto','casa':'barraco','obrigado':'valeu demais','sim':'oxe, sim','não':'oxe, não','nao':'oxe, não','criança':'minino','menino':'minino'};
 const t=texto.split(/\s+/).map(p=>{ const limpo=p.toLowerCase().replace(/[.,!?]/g,''); return dic[limpo]||p; }).join(' ');
 await responder(sock,jid,msg,'🌵 *NORDESTINÊS*\n━━━━━━━━━━━━━━━\n🎶 "'+t+', visse?"\n\n☀️ Oxente, que coisa arretada!');

 } };
