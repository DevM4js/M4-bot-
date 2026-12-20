// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="habitogrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"habitogrupo",aliases:[],description:"Hábito do grupo com check-in diário",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const hoje=new Intl.DateTimeFormat('en-Ca'.replace('Ca','CA'),{timeZone:'America/Sao_Paulo'}).format(new Date());
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='definir'){ const habito=args.slice(1).join(' ').trim();
    if(!habito){await responder(sock,chat,msg,'Use: $habitogrupo definir treinar 20 minutos');return;}
    e={habito,dias:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🌱 Hábito do grupo definido: *'+habito+'*\nCheck-in diário: $habitogrupo feito'); return; }
  if(!e){ await responder(sock,chat,msg,'🌱 Defina o hábito do grupo: $habitogrupo definir <hábito>'); return; }
  if(arg==='feito'){ e.dias[hoje]=e.dias[hoje]||[];
    if(e.dias[hoje].includes(quem(msg))){await responder(sock,chat,msg,'Check-in de hoje já feito! 🌱');return;}
    e.dias[hoje].push(quem(msg)); salvar(chat,e);
    const total=Object.values(e.dias).reduce((a,d)=>a+d.length,0);
    await responder(sock,chat,msg,'🌱 *'+nomeDe(msg)+' fez o hábito hoje!* ('+e.dias[hoje].length+' hoje, '+total+' check-ins no total)'); return; }
  await responder(sock,chat,msg,'🌱 Hábito do grupo: *'+e.habito+'*\nHoje: '+((e.dias[hoje]||[]).length)+' check-in(s)\n$habitogrupo feito');

 }};
