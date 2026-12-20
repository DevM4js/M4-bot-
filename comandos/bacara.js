// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="bacara";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"bacara",aliases:[],description:"Bacará: jogador contra banqueiro",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const valores=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  const naipes=['♠️','♥️','♦️','♣️'];
  const carta=()=>{ const v=sorteia(valores); return {texto:v+sorteia(naipes),pontos:v==='A'?1:['10','J','Q','K'].includes(v)?0:parseInt(v)}; };
  const total=mao=>mao.reduce((a,c)=>a+c.pontos,0)%10;
  const jogador=[carta(),carta()], banqueiro=[carta(),carta()];
  if(total(jogador)<=5) jogador.push(carta());
  if(total(banqueiro)<=5) banqueiro.push(carta());
  const tj=total(jogador), tb=total(banqueiro);
  const resultado=tj>tb?'🎉 *Jogador venceu!*':tb>tj?'🏦 *Banqueiro venceu!*':'🤝 *Empate!*';
  await responder(sock,chat,msg,'🃏 *BACARÁ*\nJogador: '+jogador.map(c=>c.texto).join(' ')+' = *'+tj+'*\nBanqueiro: '+banqueiro.map(c=>c.texto).join(' ')+' = *'+tb+'*\n'+resultado+'\n(no bacará, 10/J/Q/K valem 0 e só conta o último dígito)');

 }};
