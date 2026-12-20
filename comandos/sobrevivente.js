// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="sobrevivente";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"sobrevivente",aliases:[],description:"Sobrevivente: eliminação aleatória até sobrar um",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const ops=args.slice(1).join(' ').split(',').map(s=>s.trim()).filter(Boolean);
    if(ops.length<3){ await responder(sock,chat,msg,'🏝️ Use: $sobrevivente criar Ana, Bruno, Carla, Diego'); return; }
    e={restantes:ops}; salvar(chat,e);
    await responder(sock,chat,msg,'🏝️ *SOBREVIVENTE* com '+ops.length+' participantes: '+ops.join(', ')+'\nManda $sobrevivente rodada pra eliminar um aleatório!'); return; }
  if(!e){ await responder(sock,chat,msg,'🏝️ Crie: $sobrevivente criar nome1, nome2, nome3'); return; }
  if(arg==='rodada'){ const i=Math.floor(Math.random()*e.restantes.length); const fora=e.restantes.splice(i,1)[0];
    if(e.restantes.length===1){ const camp=e.restantes[0]; salvar(chat,null);
      await responder(sock,chat,msg,'💀 *'+fora+'* caiu!\n🏆 *'+camp+'* é o grande sobrevivente!'); return; }
    salvar(chat,e);
    await responder(sock,chat,msg,'💀 *'+fora+'* foi eliminado pelo destino! Restam '+e.restantes.length+': '+e.restantes.join(', ')); return; }
  await responder(sock,chat,msg,'🏝️ Restantes: '+e.restantes.join(', ')+'\n$sobrevivente rodada elimina um');

 }};
