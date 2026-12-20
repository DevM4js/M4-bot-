// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="dadosrpg";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"dadosrpg",aliases:[],description:"Rola dados de RPG em qualquer notação (2d6+3, d20...)",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const texto=(args[0]||'').toLowerCase().replace(/\s/g,'');
  const m=texto.match(/^(\d*)d(\d+)([+-]\d+)?$/);
  if(!m){ await responder(sock,chat,msg,'🎲 *DADOS DE RPG*\nUse a notação: $dadosrpg 2d6+3 • $dadosrpg d20 • $dadosrpg 1d100\nServe pra qualquer dado: d4, d6, d8, d10, d12, d20, d100...'); return; }
  const qtd=Math.min(20,parseInt(m[1]||'1')), lados=parseInt(m[2]), bonus=parseInt(m[3]||'0');
  if(lados<2||lados>1000){ await responder(sock,chat,msg,'Dado inválido! Lados entre 2 e 1000.'); return; }
  const rolagens=Array.from({length:qtd},()=>1+Math.floor(Math.random()*lados));
  const total=rolagens.reduce((a,b)=>a+b,0)+bonus;
  const critico=lados===20&&qtd===1&&rolagens[0]===20, falha=lados===20&&qtd===1&&rolagens[0]===1;
  await responder(sock,chat,msg,'🎲 *'+nomeDe(msg)+' rolou '+texto+'*\nDados: ['+rolagens.join(', ')+']'+(bonus?' '+(bonus>0?'+':'')+bonus:'')+'\nTotal: *'+total+'*'+(critico?'\n🌟 *CRÍTICO NATURAL!*':falha?'\n💀 *FALHA CRÍTICA!*':''));

 }};
