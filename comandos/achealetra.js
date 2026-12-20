// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="achealetra";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"achealetra",aliases:[],description:"Ache a letra escondida na grade",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=(args[0]||'').trim().toUpperCase();
  
  function gerar(){ const letras='ABCDEFGHJKLMNPQRSTUVWXYZ'; const alvo=sorteia(letras.split(''));
    let outra=sorteia(letras.split('')); if(outra===alvo) outra='X';
    const pos=Math.floor(Math.random()*25); const linhas=[];
    for(let l=0;l<5;l++){ let linha='ABCDE'[l]+' '; for(let c=0;c<5;c++){ linha+='`'+(l*5+c===pos?alvo:outra)+'` '; } linhas.push(linha); }
    return {grade:'   1 2 3 4 5\n'+linhas.join('\n'),resposta:'ABCDE'[Math.floor(pos/5)]+((pos%5)+1),alvo}; }

  if(!e||arg==='NOVO'){ e=gerar(); salvar(chat,e);
    await responder(sock,chat,msg,'🔤 *ACHE A LETRA*\n\n'+e.grade+'\n\nAche a letra diferente das outras e diga a posição: $achealetra B4'); return; }
  if(arg===e.resposta){ const eu=nomeDe(msg); e.pontos=e.pontos||{}; e.pontos[eu]=(e.pontos[eu]||0)+10; const pts=e.pontos; salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *'+eu+' acertou!* (+10 pts, total '+pts[eu]+') Manda $'+CHAVE+' pra outra grade!'); return; }
  await responder(sock,chat,msg,'❌ Não é essa... olha de novo! ($'+CHAVE+' novo troca a grade)');

 }};
