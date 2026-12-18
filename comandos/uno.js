// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'uno',aliases:[],description:"Jogue UNO contra o bot combinando cor ou número",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const cores=[['🔴','vermelho'],['🔵','azul'],['🟢','verde'],['🟡','amarelo']];
 const novaCarta=()=>{const c=Math.floor(Math.random()*4);return{c,n:Math.floor(Math.random()*10)};};
 const mostra=c=>cores[c.c][0]+' '+c.n;
 const arg=(args[0]||'').toLowerCase();
 if(!estado.has(jid)||arg==='novo'||arg===''){
  const mao=Array.from({length:5},novaCarta),mesa=novaCarta();
  estado.set(jid,{mao,mesa,bot:5});
  return responder(sock,jid,msg,'🎴 *UNO*\n━━━━━━━━━━━━━━━\n🃏 Carta da mesa: *'+mostra(mesa)+'*\n👤 Sua mão, '+nome+':\n'+mao.map((c,i)=>(i+1)+'️⃣ '+mostra(c)).join('\n')+'\n━━━━━━━━━━━━━━━\n👉 Jogue pelo número: *$uno 1* (mesma cor ou mesmo número)\n👉 Sem carta? Compre: *$uno comprar*');}
 const j=estado.get(jid);
 if(arg==='comprar'){j.mao.push(novaCarta());
  return responder(sock,jid,msg,'🎴 *UNO*\n━━━━━━━━━━━━━━━\n🛒 Você comprou uma carta!\n🃏 Mesa: *'+mostra(j.mesa)+'*\n👤 Sua mão ('+j.mao.length+' cartas):\n'+j.mao.map((c,i)=>(i+1)+'️⃣ '+mostra(c)).join('\n')+'\n👉 Jogue: *$uno <número>* ou *$uno comprar*');}
 const idx=parseInt(arg)-1;
 if(isNaN(idx)||idx<0||idx>=j.mao.length)return responder(sock,jid,msg,'⚠️ Escolha uma carta de *1 a '+j.mao.length+'* ou *$uno comprar*');
 const carta=j.mao[idx];
 if(carta.c!==j.mesa.c&&carta.n!==j.mesa.n)
  return responder(sock,jid,msg,'❌ A carta '+mostra(carta)+' não combina com a mesa ('+mostra(j.mesa)+')!\n👉 Jogue outra ou *$uno comprar*');
 j.mao.splice(idx,1);j.mesa=carta;
 if(j.mao.length===0){estado.delete(jid);
  return responder(sock,jid,msg,'🎴 *UNO*\n━━━━━━━━━━━━━━━\n🏆 *UNO! Você venceu, '+nome+'!* Zerou a mão!\n▶️ Novo jogo: *$uno*');}
 // vez do bot: 65% de chance de jogar
 let botTxt;
 if(Math.random()<0.65){j.bot--;const bc={c:Math.random()<0.5?j.mesa.c:Math.floor(Math.random()*4),n:j.mesa.n};
  if(Math.random()<0.5)bc.n=Math.floor(Math.random()*10);
  j.mesa=bc;botTxt='🤖 Bot jogou *'+mostra(bc)+'* (restam '+j.bot+' cartas pra ele)';
  if(j.bot<=0){estado.delete(jid);
   return responder(sock,jid,msg,'🎴 *UNO*\n━━━━━━━━━━━━━━━\n'+botTxt+'\n😅 *O bot zerou a mão e venceu!*\n▶️ Revanche: *$uno*');}
 }else{j.bot++;botTxt='🤖 Bot não tinha carta e comprou uma (agora tem '+j.bot+')';}
 const unoAviso=j.mao.length===1?'\n📣 *Você só tem 1 carta: UNO!*':'';
 return responder(sock,jid,msg,'🎴 *UNO*\n━━━━━━━━━━━━━━━\n✅ Você jogou *'+mostra(carta)+'*\n'+botTxt+'\n🃏 Mesa agora: *'+mostra(j.mesa)+'*\n👤 Sua mão ('+j.mao.length+'):\n'+j.mao.map((c,i)=>(i+1)+'️⃣ '+mostra(c)).join('\n')+unoAviso+'\n👉 *$uno <número>* ou *$uno comprar*');
} };
