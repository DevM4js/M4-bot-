// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="metagrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"metagrupo",aliases:[],description:"Meta coletiva com barra de progresso",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const partes=args.slice(1).join(' ').split('|').map(s=>s.trim());
    const alvo=parseFloat((partes[1]||'').replace(',','.'));
    if(!partes[0]||!(alvo>0)){await responder(sock,chat,msg,'🎯 Use: $metagrupo criar Ler 1000 páginas | 1000');return;}
    e={nome:partes[0],alvo,atual:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🎯 Meta criada: *'+e.nome+'* (0/'+alvo+')\nContribua: $metagrupo somar <valor>'); return; }
  if(!e){ await responder(sock,chat,msg,'🎯 Crie uma meta: $metagrupo criar <nome> | <alvo>'); return; }
  if(arg==='somar'){ const v=parseFloat((args[1]||'').replace(',','.'));
    if(!(v>0)){await responder(sock,chat,msg,'Some um valor: $metagrupo somar 50');return;}
    e.atual+=v; salvar(chat,e);
    const pct=Math.min(100,Math.round(e.atual/e.alvo*100));
    const barra='█'.repeat(Math.round(pct/10))+'░'.repeat(10-Math.round(pct/10));
    await responder(sock,chat,msg,'🎯 *'+e.nome+'*\n'+barra+' '+pct+'% ('+e.atual+'/'+e.alvo+')'+(pct>=100?'\n🎉 *META BATIDA!*':'')); return; }
  const pct=Math.min(100,Math.round(e.atual/e.alvo*100));
  await responder(sock,chat,msg,'🎯 *'+e.nome+'*: '+e.atual+'/'+e.alvo+' ('+pct+'%)\n$metagrupo somar <valor>');

 }};
