// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'batalhanaval',aliases:[],description:"Batalha naval em grade 5x5, afunde 3 navios",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const letras='ABCDE';
 const grade=j=>{let t='⬛'+letras.split('').map(l=>' '+l).join('')+'\n';
  for(let l=0;l<5;l++){t+=(l+1)+'️⃣';for(let c=0;c<5;c++){const k=l*5+c;
   t+=j.tiros.has(k)?(j.navios.has(k)?'💥':'💧'):'🌊';}t+='\n';}return t.trim();};
 const arg=(args[0]||'').toUpperCase();
 if(!estado.has(jid)||arg==='NOVO'||arg===''){
  const navios=new Set();while(navios.size<3)navios.add(Math.floor(Math.random()*25));
  estado.set(jid,{navios,tiros:new Set(),restam:10,acertos:0});
  return responder(sock,jid,msg,'🚢 *BATALHA NAVAL*\n━━━━━━━━━━━━━━━\n🌊 Escondi *3 navios* na grade 5x5. Você tem *10 tiros*!\n'+grade(estado.get(jid))+'\n👉 Atire assim: *$batalhanaval B3* (letra A-E + número 1-5)');}
 const j=estado.get(jid),m=arg.match(/^([A-E])([1-5])$/);
 if(!m)return responder(sock,jid,msg,'⚠️ Atire com letra e número, ex.: *$batalhanaval C4*');
 const pos=(parseInt(m[2])-1)*5+letras.indexOf(m[1]);
 if(j.tiros.has(pos))return responder(sock,jid,msg,'⚠️ Você já atirou em *'+arg+'*! Escolha outra posição.');
 j.tiros.add(pos);j.restam--;
 const acertou=j.navios.has(pos);if(acertou)j.acertos++;
 if(j.acertos>=3){estado.delete(jid);
  return responder(sock,jid,msg,'🚢 *BATALHA NAVAL*\n━━━━━━━━━━━━━━━\n'+grade(j)+'\n🏆 *Você afundou os 3 navios, '+nome+'!* Sobraram '+j.restam+' tiros.\n▶️ Novo jogo: *$batalhanaval*');}
 if(j.restam<=0){const onde=[...j.navios].map(p=>letras[p%5]+(Math.floor(p/5)+1)).join(', ');estado.delete(jid);
  return responder(sock,jid,msg,'🚢 *BATALHA NAVAL*\n━━━━━━━━━━━━━━━\n'+grade(j)+'\n😅 *Acabaram os tiros!* Os navios estavam em: *'+onde+'*\n▶️ Tente de novo: *$batalhanaval*');}
 return responder(sock,jid,msg,'🚢 *BATALHA NAVAL*\n━━━━━━━━━━━━━━━\n'+(acertou?'💥 *ACERTOU um navio em '+arg+'!*':'💧 Água em '+arg+'...')+'\n'+grade(j)+'\n🎯 Navios afundados: '+j.acertos+'/3 | 💣 Tiros restantes: '+j.restam+'\n👉 Próximo tiro: *$batalhanaval <posição>*');
} };
