// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textomineiro",aliases:["mineirofala"],description:"Traduz o texto pro mineirês",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`🧀 *MINEIRÊS*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textomineiro Vamos tomar um café amigo`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const dic={'amigo':'cumpadi','amiga':'cumadi','oi':'ô trem bão','olá':'ô trem bão','café':'cafezim','cafe':'cafezim','comida':'um trem pra cumê','muito':'demais da conta','bom':'bão','legal':'bão demais','vamos':'bora','casa':'roça','dinheiro':'uns trocado','rápido':'ligeiro','rapido':'ligeiro','obrigado':'brigadão','sim':'uai, sim','não':'uai, não','nao':'uai, não'};
 const t=texto.split(/\s+/).map(p=>{ const limpo=p.toLowerCase().replace(/[.,!?]/g,''); return dic[limpo]||p; }).join(' ');
 await responder(sock,jid,msg,'🧀 *MINEIRÊS*\n━━━━━━━━━━━━━━━\n☕ "'+t+', uai!"\n\n🌽 Trem bão é trem bão, sô!');

 } };
