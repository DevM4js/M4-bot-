// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="bolichegrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"bolichegrupo",aliases:[],description:"Boliche: derrube os pinos em 5 frames",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(!e||arg==='novo'){ e={frame:1,pinos:10,jogada:1,pontos:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🎳 *BOLICHE* — frame 1/5, 10 pinos de pé.\nRole a bola: $bolichegrupo rolar'); return; }
  if(arg!=='rolar'&&arg){ await responder(sock,chat,msg,'🎳 Role: $bolichegrupo rolar'); return; }
  const derrubados=Math.floor(Math.random()*(e.pinos+1));
  e.pinos-=derrubados; e.pontos+=derrubados;
  let textoMsg='🎳 Derrubou *'+derrubados+'* pino(s)! ';
  if(e.pinos===0&&e.jogada===1){ e.pontos+=10; textoMsg+='🎉 *STRIKE!* +10 de bônus. '; }
  else if(e.pinos===0){ e.pontos+=5; textoMsg+='✅ *Spare!* +5 de bônus. '; }
  if(e.pinos===0||e.jogada===2){ e.frame++; e.pinos=10; e.jogada=1;
    if(e.frame>5){ const pts=e.pontos; salvar(chat,null);
      await responder(sock,chat,msg,textoMsg+'\n🏆 *Fim do boliche! Total: '+pts+' pts*'); return; }
    textoMsg+='Frame '+e.frame+'/5, pinos novos!'; }
  else { e.jogada=2; textoMsg+='Sobraram '+e.pinos+' pinos pra segunda bola.'; }
  salvar(chat,e);
  await responder(sock,chat,msg,textoMsg+'\nPontos: '+e.pontos);

 }};
