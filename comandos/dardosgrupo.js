// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="dardosgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"dardosgrupo",aliases:[],description:"Dardos: mire no centro, meio ou borda",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(!e||arg==='novo'){ e={dardos:3,pontos:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🎯 *DARDOS* — 3 dardos.\nMire: $dardosgrupo centro (arriscado, até 50), $dardosgrupo meio (até 25) ou $dardosgrupo borda (seguro, até 10)'); return; }
  if(!['centro','meio','borda'].includes(arg)){ await responder(sock,chat,msg,'🎯 Mire: $dardosgrupo centro/meio/borda (dardos restantes: '+e.dardos+')'); return; }
  const sorte=Math.random(); let pts=0;
  if(arg==='centro') pts=sorte<0.25?50:sorte<0.5?25:sorte<0.8?10:0;
  else if(arg==='meio') pts=sorte<0.5?25:sorte<0.85?10:0;
  else pts=sorte<0.9?10:0;
  e.pontos+=pts; e.dardos--;
  if(e.dardos<=0){ const total=e.pontos; salvar(chat,null);
    await responder(sock,chat,msg,'🎯 Último dardo: +'+pts+' pts\n🏆 *Total: '+total+' pts nos dardos!*'); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'🎯 Mirando no '+arg+': +'+pts+' pts (total '+e.pontos+', dardos restantes: '+e.dardos+')');

 }};
