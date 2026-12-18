// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'girarroda',aliases:[],description:"Gire a roda de prêmios e acumule pontos",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const chave=jid+'|'+(msg.key.participant||'');
 const premios=[['💰 1000 pontos',1000,2],['🎁 500 pontos',500,5],['⭐ 250 pontos',250,10],['🍀 100 pontos',100,20],['🎈 50 pontos',50,25],['😅 10 pontos',10,25],['💣 Perdeu tudo da rodada',0,8],['👑 JACKPOT 5000 pontos',5000,1],['🔁 Giro extra +200',200,4]];
 let totalPeso=0;for(const p of premios)totalPeso+=p[2];
 let sorteio=Math.random()*totalPeso,premio=premios[0];
 for(const p of premios){sorteio-=p[2];if(sorteio<=0){premio=p;break;}}
 const saldo=(estado.get(chave)||0)+premio[1];estado.set(chave,saldo);
 const roda=premios.map(p=>p[0]).join(' • ');
 return responder(sock,jid,msg,'🎡 *GIRAR A RODA*\n━━━━━━━━━━━━━━━\n🎠 A roda girou para '+nome+'...\n🎉 Parou em: *'+premio[0]+'*\n━━━━━━━━━━━━━━━\n🏦 Seu saldo total: *'+saldo+' pontos*\n🎡 Prêmios da roda: '+roda+'\n🔁 Girar de novo: *$girarroda*');
} };
