// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'labirinto',aliases:[],description:"Escape do labirinto com comandos de direção",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const mapas=[
  ['#######','#S....#','#.###.#','#...#.#','###.#.#','#....E#','#######'],
  ['#######','#S#...#','#.#.#.#','#.#...#','#..##.#','##...E#','#######'],
  ['########','#S.....#','#.####.#','#.#....#','#.#.##.#','#...#E.#','########']];
 const arg=(args[0]||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const desenha=j=>j.mapa.map((linha,l)=>linha.split('').map((ch,c)=>{
   if(l===j.l&&c===j.c)return'🧍';
   if(ch==='#')return'🧱';if(ch==='E')return'🏁';return'⬜';}).join('')).join('\n');
 if(!estado.has(jid)||arg===''||arg==='novo'){
  const mapa=mapas[Math.floor(Math.random()*mapas.length)];
  let l=1,c=1;mapa.forEach((linha,li)=>{const ci=linha.indexOf('S');if(ci>=0){l=li;c=ci;}});
  estado.set(jid,{mapa,l,c,passos:0});
  return responder(sock,jid,msg,'🌀 *LABIRINTO*\n━━━━━━━━━━━━━━━\n🧍 Você é o bonequinho. Chegue na bandeira 🏁!\n'+desenha(estado.get(jid))+'\n👉 Mova-se: *$labirinto cima* / *baixo* / *esquerda* / *direita*');}
 const j=estado.get(jid);
 const dirs={cima:[-1,0],baixo:[1,0],esquerda:[0,-1],direita:[0,1]};
 if(!dirs[arg])return responder(sock,jid,msg,'⚠️ Use: *$labirinto cima*, *baixo*, *esquerda* ou *direita*');
 const nl=j.l+dirs[arg][0],nc=j.c+dirs[arg][1];
 if(!j.mapa[nl]||j.mapa[nl][nc]==='#')
  return responder(sock,jid,msg,'🧱 *Parede!* Não dá para ir para '+arg+'.\n'+desenha(j)+'\n👉 Tente outra direção: *$labirinto <direção>*');
 j.l=nl;j.c=nc;j.passos++;
 if(j.mapa[nl][nc]==='E'){estado.delete(jid);
  return responder(sock,jid,msg,'🌀 *LABIRINTO*\n━━━━━━━━━━━━━━━\n🏆 *Você escapou, '+nome+'!* Em *'+j.passos+' passos*!\n▶️ Novo labirinto: *$labirinto*');}
 return responder(sock,jid,msg,'🌀 *LABIRINTO*\n━━━━━━━━━━━━━━━\n'+desenha(j)+'\n👣 Passos: '+j.passos+'\n👉 *$labirinto cima/baixo/esquerda/direita*');
} };
