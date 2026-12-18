// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'maiormenor',aliases:[],description:"Adivinhe se a próxima carta é maior ou menor",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const valores=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],naipes=['♠️','♥️','♦️','♣️'];
 const carta=()=>{const v=Math.floor(Math.random()*13);return{v,t:valores[v]+naipes[Math.floor(Math.random()*4)]};};
 const arg=(args[0]||'').toLowerCase();
 if(!estado.has(jid)||arg==='novo'||arg===''){
  const c=carta();estado.set(jid,{c,seq:0,recorde:(estado.get(jid)||{}).recorde||0});
  return responder(sock,jid,msg,'🃏 *MAIOR OU MENOR*\n━━━━━━━━━━━━━━━\n🎴 Carta atual: *'+c.t+'*\n🤔 A próxima carta será maior ou menor?\n\n👉 *$maiormenor maior*\n👉 *$maiormenor menor*\n💡 Ás (A) é a menor, Rei (K) é a maior.');}
 if(!['maior','menor'].includes(arg))return responder(sock,jid,msg,'⚠️ Responda *$maiormenor maior* ou *$maiormenor menor*');
 const j=estado.get(jid);let nova=carta();
 while(nova.v===j.c.v)nova=carta();
 const acertou=(arg==='maior')===(nova.v>j.c.v);
 if(acertou){j.seq++;j.recorde=Math.max(j.recorde,j.seq);const antiga=j.c;j.c=nova;
  return responder(sock,jid,msg,'🃏 *MAIOR OU MENOR*\n━━━━━━━━━━━━━━━\n✅ *Acertou, '+nome+'!* '+antiga.t+' → *'+nova.t+'*\n🔥 Sequência: *'+j.seq+'* acerto(s) | 🏆 Recorde do grupo: '+j.recorde+'\n\n🤔 E agora, a próxima é maior ou menor que *'+nova.t+'*?\n👉 *$maiormenor maior* ou *$maiormenor menor*');}
 const seq=j.seq;estado.delete(jid);
 return responder(sock,jid,msg,'🃏 *MAIOR OU MENOR*\n━━━━━━━━━━━━━━━\n❌ *Errou!* Era '+j.c.t+' → *'+nova.t+'*\n🔥 Sua sequência parou em *'+seq+'* acerto(s).\n▶️ Novo jogo: *$maiormenor*');
} };
