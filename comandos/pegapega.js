// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const CHAVE="pegapega";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"pegapega",aliases:[],description:"Pega-pega do grupo: quem é o pegador pega alguém",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='iniciar'||!e){ e={pegador:quem(msg),nome:nomeDe(msg),pegadas:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🏃 *PEGA-PEGA* começou! O pegador é *'+nomeDe(msg)+'*!\nPegador: pegue alguém com $pegapega pegar @pessoa'); return; }
  if(arg==='pegar'){ if(quem(msg)!==e.pegador){ await responder(sock,chat,msg,'Você não é o pegador! Quem pega é *'+e.nome+'*. Corre! 🏃'); return; }
    const alvoInfo=await resolverAlvo(sock,msg,args.slice(1),'');
    if(!alvoInfo.temAlvo){ await responder(sock,chat,msg,'Pegue alguém: $pegapega pegar @pessoa'); return; }
    const antigo=e.nome; e.pegador=alvoInfo.jid||quem(msg); e.nome=alvoInfo.texto; e.pegadas++; salvar(chat,e);
    await sock.sendMessage(chat,{text:'🏃 *PEGUEI!* '+antigo+' pegou '+alvoInfo.texto+'!\nAgora o pegador é '+alvoInfo.texto+'! Corre, galera! ('+e.pegadas+' pegadas)',...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg}); return; }
  await responder(sock,chat,msg,'🏃 O pegador atual é *'+e.nome+'* ('+e.pegadas+' pegadas)\nPegador pega com: $pegapega pegar @pessoa');

 }};
