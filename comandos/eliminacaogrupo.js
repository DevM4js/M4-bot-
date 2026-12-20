// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="eliminacaogrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"eliminacaogrupo",aliases:[],description:"Eliminação por votação, rodada a rodada",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const ops=args.slice(1).join(' ').split(',').map(s=>s.trim()).filter(Boolean);
    if(ops.length<3){ await responder(sock,chat,msg,'🚪 Use: $eliminacaogrupo criar Ana, Bruno, Carla, Diego'); return; }
    e={restantes:ops,votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🚪 *ELIMINAÇÃO* começou! Restantes: '+ops.join(', ')+'\nVote em quem sai: $eliminacaogrupo votar <nome> • $eliminacaogrupo fechar elimina o mais votado'); return; }
  if(!e){ await responder(sock,chat,msg,'🚪 Crie: $eliminacaogrupo criar nome1, nome2, nome3'); return; }
  if(arg==='votar'){ const alvo=args.slice(1).join(' ').trim();
    const achado=e.restantes.find(r=>norm(r)===norm(alvo));
    if(!achado){ await responder(sock,chat,msg,'Nome não está na lista: '+e.restantes.join(', ')); return; }
    e.votos[quem(msg)]=achado; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' pra eliminar *'+achado+'* registrado!'); return; }
  if(arg==='fechar'){ const cont={}; Object.values(e.votos).forEach(v=>cont[v]=(cont[v]||0)+1);
    const eliminado=Object.entries(cont).sort((a,b)=>b[1]-a[1])[0];
    if(!eliminado){ await responder(sock,chat,msg,'Ninguém votou ainda!'); return; }
    e.restantes=e.restantes.filter(r=>r!==eliminado[0]); e.votos={};
    if(e.restantes.length===1){ const camp=e.restantes[0]; salvar(chat,null);
      await responder(sock,chat,msg,'🚪 *'+eliminado[0]+'* foi eliminado!\n🏆 *'+camp+'* é o último restante e vence!'); return; }
    salvar(chat,e);
    await responder(sock,chat,msg,'🚪 *'+eliminado[0]+'* eliminado com '+eliminado[1]+' voto(s)! Restam: '+e.restantes.join(', ')); return; }
  await responder(sock,chat,msg,'🚪 Restantes: '+e.restantes.join(', ')+'\nVote: $eliminacaogrupo votar <nome> • $eliminacaogrupo fechar');

 }};
