// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'truco',aliases:[],description:"Tire cartas de truco e descubra a manilha",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const ordem=['4','5','6','7','Q','J','K','A','2','3'],naipes=[['♣️','Paus'],['♥️','Copas'],['♠️','Espadas'],['♦️','Ouros']];
 const baralho=[];for(const v of ordem)for(const n of naipes)baralho.push({v,n});
 for(let i=baralho.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[baralho[i],baralho[k]]=[baralho[k],baralho[i]];}
 const vira=baralho[0],mao=baralho.slice(1,4);
 const manilha=ordem[(ordem.indexOf(vira.v)+1)%ordem.length];
 const forca=c=>c.v===manilha?100+naipes.findIndex(n=>n[0]===c.n[0]):ordem.indexOf(c.v);
 const melhor=mao.reduce((a,b)=>forca(b)>forca(a)?b:a);
 const txt=mao.map((c,i)=>(i+1)+'️⃣ *'+c.v+c.n[0]+'*'+(c.v===manilha?' ⭐ MANILHA!':'')).join('\n');
 const temManilha=mao.some(c=>c.v===manilha);
 return responder(sock,jid,msg,'🃏 *TRUCO!*\n━━━━━━━━━━━━━━━\n👤 Mão de '+nome+':\n'+txt+'\n━━━━━━━━━━━━━━━\n🔄 Vira: *'+vira.v+vira.n[0]+'* → manilha é o *'+manilha+'*\n💪 Sua carta mais forte: *'+melhor.v+melhor.n[0]+'*\n'+(temManilha?'🔥 *Você tem manilha!* Pode gritar TRUCO!':'😬 Sem manilha... jogue com calma!')+'\n🔁 Nova mão: *$truco*');
} };
