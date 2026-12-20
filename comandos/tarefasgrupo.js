// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="tarefasgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"tarefasgrupo",aliases:[],description:"Lista de tarefas do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{tarefas:[]}; const arg=norm(args[0]||'');
  if(arg==='add'){ const tarefa=args.slice(1).join(' ').trim();
    if(!tarefa){await responder(sock,chat,msg,'Use: $tarefasgrupo add comprar carvão');return;}
    e.tarefas.push({texto:tarefa,feita:false}); salvar(chat,e);
    await responder(sock,chat,msg,'📋 Tarefa '+(e.tarefas.length)+' adicionada: *'+tarefa+'*'); return; }
  if(arg==='feita'){ const n=parseInt(args[1])-1;
    if(!(e.tarefas[n])){await responder(sock,chat,msg,'Tarefa não encontrada. Veja $tarefasgrupo');return;}
    e.tarefas[n].feita=true; salvar(chat,e);
    await responder(sock,chat,msg,'✅ Tarefa feita por '+nomeDe(msg)+': *'+e.tarefas[n].texto+'*'); return; }
  if(arg==='limpar'){ salvar(chat,null); await responder(sock,chat,msg,'📋 Tarefas apagadas.'); return; }
  await responder(sock,chat,msg,'📋 *TAREFAS DO GRUPO*\n'+(e.tarefas.map((t,i)=>(i+1)+'. '+(t.feita?'✅':'⬜')+' '+t.texto).join('\n')||'Nenhuma tarefa.')+'\n\n$tarefasgrupo add <tarefa> • $tarefasgrupo feita <número>');

 }};
