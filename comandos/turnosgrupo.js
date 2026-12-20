// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="turnosgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"turnosgrupo",aliases:[],description:"Rodízio de turnos do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const nomes=args.slice(1).join(' ').split(',').map(s=>s.trim()).filter(Boolean);
    if(nomes.length<2){await responder(sock,chat,msg,'🔄 Use: $turnosgrupo criar Ana, Bruno, Carla');return;}
    e={nomes,vez:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🔄 Rodízio criado: '+nomes.join(' → ')+'\nVez de: *'+nomes[0]+'* ($turnosgrupo proximo passa a vez)'); return; }
  if(!e){ await responder(sock,chat,msg,'🔄 Crie: $turnosgrupo criar nome1, nome2, nome3'); return; }
  if(arg==='proximo'){ e.vez=(e.vez+1)%e.nomes.length; salvar(chat,e);
    await responder(sock,chat,msg,'🔄 Agora é a vez de: *'+e.nomes[e.vez]+'*'); return; }
  await responder(sock,chat,msg,'🔄 Rodízio: '+e.nomes.join(' → ')+'\nVez atual: *'+e.nomes[e.vez]+'*');

 }};
