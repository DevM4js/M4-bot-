// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="tetriscoluna";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"tetriscoluna",aliases:[],description:"Tetris de colunas: empilhe e limpe linhas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  const mostrar=()=>{ const linhas=[]; for(let l=5;l>=0;l--){ linhas.push(e.grade[l].map(c=>c?'🟦':'⬛').join('')); }
    return linhas.join('\n')+'\n1️⃣2️⃣3️⃣4️⃣5️⃣'; };
  if(!e||arg==='novo'){ e={grade:Array.from({length:6},()=>[0,0,0,0,0]),pontos:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🧱 *TETRIS DE COLUNAS*\n'+mostrar()+'\nSolte um bloco numa coluna: $tetriscoluna 3\nComplete uma linha inteira pra limpar e pontuar!'); return; }
  const col=parseInt(args[0])-1;
  if(!(col>=0&&col<5)){ await responder(sock,chat,msg,'🧱 Solte numa coluna de 1 a 5: $tetriscoluna 3\n'+mostrar()); return; }
  let linha=-1; for(let l=0;l<6;l++){ if(!e.grade[l][col]){linha=l;break;} }
  if(linha<0){ const pts=e.pontos; salvar(chat,null);
    await responder(sock,chat,msg,'💀 Coluna cheia! *Fim de jogo* com '+pts+' pts. $tetriscoluna novo pra recomeçar'); return; }
  e.grade[linha][col]=1;
  let limpas=0;
  e.grade=e.grade.filter(l=>{ if(l.every(c=>c)){limpas++;return false;} return true; });
  while(e.grade.length<6)e.grade.push([0,0,0,0,0]);
  e.pontos+=limpas*100; salvar(chat,e);
  await responder(sock,chat,msg,'🧱 '+(limpas?'🎉 Linha limpa! +'+(limpas*100)+' pts\n':'')+mostrar()+'\nPontos: '+e.pontos);

 }};
