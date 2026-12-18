// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'campominado',aliases:[],description:"Campo minado 5x5: revele sem explodir",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)',letras='ABCDE';
 const vizinhos=p=>{const l=Math.floor(p/5),c=p%5,r=[];
  for(let dl=-1;dl<=1;dl++)for(let dc=-1;dc<=1;dc++){const nl=l+dl,nc=c+dc;
   if(nl>=0&&nl<5&&nc>=0&&nc<5&&(dl||dc))r.push(nl*5+nc);}return r;};
 const grade=(j,mostrarMinas)=>{let t='⬛'+letras.split('').map(x=>' '+x).join('')+'\n';
  for(let l=0;l<5;l++){t+=(l+1)+'️⃣';for(let c=0;c<5;c++){const p=l*5+c;
   if(mostrarMinas&&j.minas.has(p))t+='💣';
   else if(j.abertas.has(p)){const n=vizinhos(p).filter(v=>j.minas.has(v)).length;
    t+=n?['0️⃣','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣'][n]:'⬜';}
   else t+='🟩';}t+='\n';}return t.trim();};
 const arg=(args[0]||'').toUpperCase();
 if(!estado.has(jid)||arg==='NOVO'||arg===''){
  const minas=new Set();while(minas.size<5)minas.add(Math.floor(Math.random()*25));
  estado.set(jid,{minas,abertas:new Set()});
  return responder(sock,jid,msg,'💣 *CAMPO MINADO*\n━━━━━━━━━━━━━━━\n🟩 Grade 5x5 com *5 minas* escondidas. Revele todas as casas seguras!\n'+grade(estado.get(jid),false)+'\n👉 Revele assim: *$campominado B3*\n💡 O número mostra quantas minas há ao redor.');}
 const j=estado.get(jid),m=arg.match(/^([A-E])([1-5])$/);
 if(!m)return responder(sock,jid,msg,'⚠️ Revele com letra e número, ex.: *$campominado C2*');
 const pos=(parseInt(m[2])-1)*5+letras.indexOf(m[1]);
 if(j.abertas.has(pos))return responder(sock,jid,msg,'⚠️ *'+arg+'* já está aberta!');
 if(j.minas.has(pos)){estado.delete(jid);
  return responder(sock,jid,msg,'💣 *CAMPO MINADO*\n━━━━━━━━━━━━━━━\n💥 *BOOM!* Você pisou numa mina em '+arg+', '+nome+'!\n'+grade(j,true)+'\n▶️ Novo jogo: *$campominado*');}
 const pilha=[pos];
 while(pilha.length){const p=pilha.pop();if(j.abertas.has(p)||j.minas.has(p))continue;
  j.abertas.add(p);
  if(!vizinhos(p).some(v=>j.minas.has(v)))for(const v of vizinhos(p))pilha.push(v);}
 if(j.abertas.size>=20){estado.delete(jid);
  return responder(sock,jid,msg,'💣 *CAMPO MINADO*\n━━━━━━━━━━━━━━━\n'+grade(j,true)+'\n🏆 *Você venceu, '+nome+'!* Revelou todas as casas seguras!\n▶️ Novo jogo: *$campominado*');}
 return responder(sock,jid,msg,'💣 *CAMPO MINADO*\n━━━━━━━━━━━━━━━\n✅ Seguro em '+arg+'!\n'+grade(j,false)+'\n🎯 Casas abertas: '+j.abertas.size+'/20\n👉 Próxima: *$campominado <posição>*');
} };
