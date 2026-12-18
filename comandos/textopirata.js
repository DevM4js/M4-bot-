// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"textopirata",aliases:["piratafala"],description:"Traduz o texto pra fala de pirata",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const USO=`🏴‍☠️ *FALA DE PIRATA*
━━━━━━━━━━━━━━━
📌 Exemplo:
$textopirata Vamos buscar o tesouro amigo`;

 const texto=args.join(' ').trim();
 if(!texto){ await responder(sock,jid,msg,USO); return; }

 const dic={'amigo':'marujo','amigos':'marujos','oi':'ahoy','olá':'ahoy','ola':'ahoy','sim':'arr','não':'nay','nao':'nay','dinheiro':'dobrões de ouro','tesouro':'baú de ouro','casa':'navio','carro':'barco','comida':'rancho','bebida':'rum','cerveja':'rum','você':'vossa mercê','voce':'vossa mercê','eu':'este capitão','vamos':'içar velas e vamos','rápido':'a todo pano','rapido':'a todo pano','legal':'de primeira, arr','obrigado':'grato, marujo','tchau':'até os mares nos reunirem'};
 const t=texto.split(/\s+/).map(p=>{ const limpo=p.toLowerCase().replace(/[.,!?]/g,''); return dic[limpo]||p; }).join(' ');
 await responder(sock,jid,msg,'🏴‍☠️ *FALA DE PIRATA*\n━━━━━━━━━━━━━━━\n🦜 "'+t+', arr!"\n\n⚓ Yo-ho-ho! 🏴‍☠️');

 } };
