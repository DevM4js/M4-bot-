// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="contemosemojis";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"contemosemojis",aliases:[],description:"Conte quantos emojis alvo tem na grade",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=(args[0]||'').trim();
  if(!e||norm(arg)==='novo'){ const alvos=['🍎','⭐','🐶','⚽','🌸']; const alvo=sorteia(alvos);
    const outros=alvos.filter(a=>a!==alvo); let grade='',cont=0;
    for(let l=0;l<4;l++){ for(let c=0;c<6;c++){ if(Math.random()<0.35){grade+=alvo+' ';cont++;} else grade+=sorteia(outros)+' '; } grade+='\n'; }
    if(cont===0){ grade=alvo+' '+grade; cont=1; }
    e={grade,alvo,resposta:String(cont)}; salvar(chat,e);
    await responder(sock,chat,msg,'🧮 *CONTE OS EMOJIS*\n\n'+grade+'\nQuantos '+alvo+' tem na grade? Responda: $contemosemojis <número>'); return; }
  if(arg===e.resposta){ salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *'+nomeDe(msg)+' acertou!* Eram '+e.resposta+' '+e.alvo+'. Manda $contemosemojis pra outra!'); return; }
  await responder(sock,chat,msg,'❌ Não é isso... conta de novo com calma!');

 }};
