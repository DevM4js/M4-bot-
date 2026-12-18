// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'penaltis',aliases:[],description:"Disputa de pênaltis: 5 chutes contra o goleiro",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const arg=(args[0]||'').toLowerCase();
 const placar=j=>'⚽'.repeat(j.gols)+'❌'.repeat(j.chutes-j.gols)+'⬜'.repeat(5-j.chutes);
 if(!estado.has(jid)||arg===''||arg==='novo'){
  estado.set(jid,{chutes:0,gols:0});
  return responder(sock,jid,msg,'⚽ *PÊNALTIS*\n━━━━━━━━━━━━━━━\n🥅 Você tem *5 chutes* contra o goleiro do bot!\n👉 Escolha onde chutar:\n*$penaltis esquerda* | *$penaltis meio* | *$penaltis direita*');}
 const j=estado.get(jid);
 if(!['esquerda','meio','direita'].includes(arg))
  return responder(sock,jid,msg,'⚠️ Chute em: *$penaltis esquerda*, *meio* ou *direita*');
 const goleiro=['esquerda','meio','direita'][Math.floor(Math.random()*3)];
 j.chutes++;
 const gol=goleiro!==arg;if(gol)j.gols++;
 const desenho='🥅🧤 Goleiro pulou para a *'+goleiro+'*';
 if(j.chutes>=5){const gols=j.gols;estado.delete(jid);
  const nota=gols===5?'🏆 *PERFEITO! 5 de 5!*':gols>=3?'🎉 *Craque dos pênaltis!*':gols>=1?'😅 *Dá pra melhorar!*':'🧤 *O goleiro pegou todas!*';
  return responder(sock,jid,msg,'⚽ *PÊNALTIS*\n━━━━━━━━━━━━━━━\n'+(gol?'⚽ *GOOOL!*':'🧤 *DEFENDEU!*')+' '+desenho+'\n'+placar({gols,chutes:5})+'\n'+nota+' '+nome+' fez *'+gols+'/5* gols.\n▶️ Nova disputa: *$penaltis*');}
 return responder(sock,jid,msg,'⚽ *PÊNALTIS*\n━━━━━━━━━━━━━━━\n'+(gol?'⚽ *GOOOL, '+nome+'!*':'🧤 *DEFENDEU!*')+' Você chutou na *'+arg+'*.\n'+desenho+'\n'+placar(j)+'\n🎯 Gols: '+j.gols+' | Chutes: '+j.chutes+'/5\n👉 Próximo: *$penaltis esquerda/meio/direita*');
} };
