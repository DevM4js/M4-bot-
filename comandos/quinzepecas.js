// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quinzepecas";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quinzepecas",aliases:[],description:"Quebra-cabeça deslizante 3x3 (8 peças)",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  const mostrar=()=>{ const l=[]; for(let i=0;i<3;i++) l.push(e.grade.slice(i*3,i*3+3).map(n=>n===0?'⬜':'['+n+']').join(' ')); return l.join('\n'); };
  if(!e||arg==='novo'){ let grade; do{ grade=embaralha([1,2,3,4,5,6,7,8,0]); }while(grade.join('')==='123456780');
    e={grade,movimentos:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🧩 *QUEBRA-CABEÇA DESLIZANTE*\n'+mostrar()+'\nDeslize um número pro espaço vazio: $quinzepecas 5\nObjetivo: 1 2 3 / 4 5 6 / 7 8 ⬜'); return; }
  const n=parseInt(args[0]);
  if(!(n>=1&&n<=8)){ await responder(sock,chat,msg,'🧩 Deslize um número: $quinzepecas 5\n'+mostrar()); return; }
  const posN=e.grade.indexOf(n), posVazio=e.grade.indexOf(0);
  const vizinho=Math.abs(Math.floor(posN/3)-Math.floor(posVazio/3))+Math.abs((posN%3)-(posVazio%3))===1;
  if(!vizinho){ await responder(sock,chat,msg,'❌ O '+n+' não está ao lado do espaço vazio!\n'+mostrar()); return; }
  e.grade[posVazio]=n; e.grade[posN]=0; e.movimentos++;
  if(e.grade.join('')==='123456780'){ const m=e.movimentos; salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *Quebra-cabeça resolvido em '+m+' movimentos!* Parabéns, '+nomeDe(msg)+'!'); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'🧩 Movimento '+e.movimentos+'\n'+mostrar());

 }};
