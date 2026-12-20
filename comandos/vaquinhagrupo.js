// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="vaquinhagrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"vaquinhagrupo",aliases:[],description:"Vaquinha do grupo (só registro de contribuições)",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const partes=args.slice(1).join(' ').split('|').map(s=>s.trim());
    const meta=parseFloat((partes[1]||'').replace(',','.'));
    if(!partes[0]||!(meta>0)){await responder(sock,chat,msg,'🐄 Use: $vaquinhagrupo criar Presente da Ana | 200');return;}
    e={nome:partes[0],meta,contribuicoes:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🐄 Vaquinha criada: *'+e.nome+'* (meta R$ '+meta+')\nContribua: $vaquinhagrupo contribuir <valor>\n(só registro aqui no bot, o dinheiro vocês combinam entre vocês)'); return; }
  if(!e){ await responder(sock,chat,msg,'🐄 Crie: $vaquinhagrupo criar <nome> | <meta>'); return; }
  if(arg==='contribuir'){ const v=parseFloat((args[1]||'').replace(',','.'));
    if(!(v>0)){await responder(sock,chat,msg,'Contribua um valor: $vaquinhagrupo contribuir 20');return;}
    e.contribuicoes[nomeDe(msg)]=(e.contribuicoes[nomeDe(msg)]||0)+v; salvar(chat,e);
    const total=Object.values(e.contribuicoes).reduce((a,b)=>a+b,0);
    await responder(sock,chat,msg,'🐄 *'+nomeDe(msg)+' contribuiu R$ '+v+'!*\nTotal: R$ '+total+' de R$ '+e.meta+(total>=e.meta?'\n🎉 *META BATIDA!*':'')); return; }
  const total=Object.values(e.contribuicoes).reduce((a,b)=>a+b,0);
  await responder(sock,chat,msg,'🐄 *'+e.nome+'*: R$ '+total+' de R$ '+e.meta+'\n'+Object.entries(e.contribuicoes).map(x=>'• '+x[0]+': R$ '+x[1]).join('\n')+'\n$vaquinhagrupo contribuir <valor>');

 }};
