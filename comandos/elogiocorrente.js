// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const CHAVE="elogiocorrente";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"elogiocorrente",aliases:[],description:"Corrente de elogios: elogie e passe pra frente",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{corrente:0}; const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){ await responder(sock,chat,msg,'💖 *CORRENTE DE ELOGIOS* ('+e.corrente+' elogios)\nElogie alguém: $elogiocorrente @pessoa você é incrível!'); return; }
  e.corrente++; salvar(chat,e);
  await sock.sendMessage(chat,{text:'💖 '+nomeDe(msg)+' elogiou '+alvoInfo.texto+'!\nCorrente com *'+e.corrente+' elogios* — agora '+alvoInfo.texto+' elogia outra pessoa: $elogiocorrente @alguém',...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});

 }};
