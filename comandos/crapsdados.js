// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="crapsdados";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"crapsdados",aliases:[],description:"Craps simplificado com dois dados",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{ponto:0,vitorias:0,derrotas:0}; const arg=norm(args[0]||'');
  if(arg==='novo'){ e={ponto:0,vitorias:0,derrotas:0}; salvar(chat,e); }
  const d1=1+Math.floor(Math.random()*6), d2=1+Math.floor(Math.random()*6), soma=d1+d2;
  let textoMsg='🎲 *CRAPS* — '+nomeDe(msg)+' rolou ['+d1+']+['+d2+'] = *'+soma+'*\n';
  if(!e.ponto){ if(soma===7||soma===11){ e.vitorias++; textoMsg+='🎉 *Natural! Você venceu!*'; }
    else if([2,3,12].includes(soma)){ e.derrotas++; textoMsg+='💀 Craps! Você perdeu.'; }
    else { e.ponto=soma; textoMsg+='🎯 Seu ponto é *'+soma+'*. Role de novo: tire '+soma+' antes do 7! ($crapsdados)'; } }
  else { if(soma===e.ponto){ e.vitorias++; textoMsg+='🎉 *Você fez o ponto '+e.ponto+' e venceu!*'; e.ponto=0; }
    else if(soma===7){ e.derrotas++; textoMsg+='💀 Saiu 7 antes do ponto. Você perdeu.'; e.ponto=0; }
    else textoMsg+='🎯 Ponto continua *'+e.ponto+'*. Role de novo! ($crapsdados)'; }
  salvar(chat,e);
  await responder(sock,chat,msg,textoMsg+'\nPlacar: '+e.vitorias+' vitória(s) x '+e.derrotas+' derrota(s)');

 }};
