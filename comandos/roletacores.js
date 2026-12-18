// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'roletacores',aliases:[],description:"Roleta de cores: aposte no vermelho, preto ou verde",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const vermelhos=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
 const aposta=(args[0]||'').toLowerCase();
 if(!['vermelho','preto','verde'].includes(aposta))
  return responder(sock,jid,msg,'🎡 *ROLETA DE CORES*\n━━━━━━━━━━━━━━━\n🔴 Vermelho e ⚫ Preto pagam *2x*\n🟢 Verde (só o zero) paga *14x*\n\n👉 Aposte: *$roletacores vermelho*\n👉 Ou: *$roletacores preto* / *$roletacores verde*');
 const numero=Math.floor(Math.random()*37);
 const cor=numero===0?'verde':vermelhos.has(numero)?'vermelho':'preto';
 const emoji=cor==='verde'?'🟢':cor==='vermelho'?'🔴':'⚫';
 const ganhou=aposta===cor;
 const premio=cor==='verde'?'14x':'2x';
 return responder(sock,jid,msg,'🎡 *ROLETA DE CORES*\n━━━━━━━━━━━━━━━\n🎲 A roleta girou... caiu no *'+numero+' '+emoji+' '+cor.toUpperCase()+'*!\n👤 '+nome+' apostou no *'+aposta+'*\n━━━━━━━━━━━━━━━\n'+(ganhou?'🏆 *Você ganhou!* Pagamento de '+premio+'!':'😅 *Não foi dessa vez!* Tente de novo: $roletacores '+aposta));
} };
