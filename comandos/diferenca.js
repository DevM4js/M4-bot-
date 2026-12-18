// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'diferenca',aliases:[],description:"Ache o emoji diferente na grade",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)',letras='ABCDE';
 const pares=[['😀','😃'],['🍎','🍏'],['⭐','🌟'],['🐶','🐺'],['🌸','🌺'],['⚽','🏐'],['🍋','🍊'],['🦁','🐯'],['🚗','🚙'],['🌙','🌛']];
 const arg=(args[0]||'').toUpperCase();
 const grade=j=>{let t='⬛'+letras.split('').map(l=>' '+l).join('')+'\n';
  for(let l=0;l<5;l++){t+=(l+1)+'️⃣';for(let c=0;c<5;c++)
   t+=(l*5+c===j.pos?j.diferente:j.normal);t+='\n';}return t.trim();};
 if(!estado.has(jid)||arg==='NOVO'||arg===''){
  const par=pares[Math.floor(Math.random()*pares.length)];
  const inverte=Math.random()<0.5;
  const j={normal:inverte?par[1]:par[0],diferente:inverte?par[0]:par[1],pos:Math.floor(Math.random()*25),inicio:Date.now()};
  estado.set(jid,j);
  return responder(sock,jid,msg,'🔍 *ACHE O DIFERENTE*\n━━━━━━━━━━━━━━━\n👀 Um emoji é diferente dos outros. Onde ele está?\n'+grade(j)+'\n👉 Responda a posição: *$diferenca B3* (letra A-E + número 1-5)');}
 const j=estado.get(jid),m=arg.match(/^([A-E])([1-5])$/);
 if(!m)return responder(sock,jid,msg,'⚠️ Responda a posição, ex.: *$diferenca C4*');
 const pos=(parseInt(m[2])-1)*5+letras.indexOf(m[1]);
 if(pos===j.pos){const tempo=((Date.now()-j.inicio)/1000).toFixed(1);estado.delete(jid);
  return responder(sock,jid,msg,'🔍 *ACHE O DIFERENTE*\n━━━━━━━━━━━━━━━\n✅ *Achou, '+nome+'!* O '+j.diferente+' estava em *'+arg+'*!\n⏱️ Tempo: *'+tempo+'s*\n▶️ Novo desafio: *$diferenca*');}
 return responder(sock,jid,msg,'❌ Não está em '+arg+', '+nome+'! Olhe bem de novo 👀\n'+grade(j)+'\n👉 *$diferenca <posição>*');
} };
