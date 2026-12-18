// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'chute',aliases:[],description:"Adivinhe o número de 1 a 100 com dicas",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)',chave=jid;
 const arg=(args[0]||'').toLowerCase();
 if(arg==='desistir'&&estado.has(chave)){const j=estado.get(chave);estado.delete(chave);
  return responder(sock,jid,msg,'🎯 *CHUTE O NÚMERO*\n━━━━━━━━━━━━━━━\n🏳️ Você desistiu, '+nome+'! O número era *'+j.n+'*.\n▶️ Novo jogo: *$chute*');}
 if(!estado.has(chave)||arg==='novo'||arg===''){
  if(arg!==''&&arg!=='novo'&&isNaN(parseInt(arg)))return responder(sock,jid,msg,'🎯 *CHUTE O NÚMERO*\n━━━━━━━━━━━━━━━\n👉 Comece com *$chute* e depois chute: *$chute 50*');
  estado.set(chave,{n:1+Math.floor(Math.random()*100),t:0});
  return responder(sock,jid,msg,'🎯 *CHUTE O NÚMERO*\n━━━━━━━━━━━━━━━\n🤔 Pensei em um número de *1 a 100*!\n👉 Chute assim: *$chute 50*\n💡 Vou dizer se é maior ou menor.\n🏳️ Desistir: *$chute desistir*');}
 const j=estado.get(chave),palpite=parseInt(arg);
 if(isNaN(palpite)||palpite<1||palpite>100)return responder(sock,jid,msg,'⚠️ Chute um número de *1 a 100*! Exemplo: *$chute 42*');
 j.t++;
 if(palpite===j.n){estado.delete(chave);
  const nota=j.t<=5?'🏆 *Mestre do chute!*':j.t<=8?'🎉 *Muito bem!*':'✅ *Conseguiu!*';
  return responder(sock,jid,msg,'🎯 *CHUTE O NÚMERO*\n━━━━━━━━━━━━━━━\n'+nota+' '+nome+', o número era *'+j.n+'*!\n🔢 Tentativas: *'+j.t+'*\n▶️ Jogar de novo: *$chute*');}
 const dica=palpite<j.n?'📈 O número é *MAIOR* que '+palpite+'!':'📉 O número é *MENOR* que '+palpite+'!';
 const perto=Math.abs(palpite-j.n)<=5?' 🔥 *Tá quente!*':Math.abs(palpite-j.n)<=15?' 🌡️ Morno...':' 🧊 Frio...';
 return responder(sock,jid,msg,'🎯 *CHUTE O NÚMERO*\n━━━━━━━━━━━━━━━\n❌ Não é '+palpite+'.'+perto+'\n'+dica+'\n🔢 Tentativa nº '+j.t+'\n👉 Próximo chute: *$chute <número>*');
} };
