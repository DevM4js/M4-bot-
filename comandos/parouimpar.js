// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'parouimpar',aliases:[],description:"Jogo de par ou ímpar contra o bot",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const escolha=(args[0]||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const num=parseInt(args[1]);
 if(!['par','impar'].includes(escolha)||isNaN(num)||num<0||num>5)
  return responder(sock,jid,msg,'✋ *PAR OU ÍMPAR*\n━━━━━━━━━━━━━━━\n🤔 Escolha par ou ímpar e um número de 0 a 5!\n\n👉 Exemplo: *$parouimpar par 3*\n👉 Ou: *$parouimpar impar 2*');
 const bot=Math.floor(Math.random()*6),soma=num+bot,resultado=soma%2===0?'par':'impar';
 const ganhou=escolha===resultado;
 const dedos=n=>'✋'.repeat(n)||'✊';
 return responder(sock,jid,msg,'✋ *PAR OU ÍMPAR*\n━━━━━━━━━━━━━━━\n👤 '+nome+': *'+num+'* '+dedos(num)+'\n🤖 Bot: *'+bot+'* '+dedos(bot)+'\n➕ Soma: *'+soma+'* → deu *'+resultado.toUpperCase()+'*!\n━━━━━━━━━━━━━━━\n'+(ganhou?'🏆 *Você ganhou, '+nome+'!* Parabéns!':'😅 *O bot ganhou dessa vez!* Tente de novo: $parouimpar par 3'));
} };
