// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const CHAVE="escondeesconde";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"escondeesconde",aliases:[],description:"Esconde-esconde do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='iniciar'||!e){ e={procurador:quem(msg),nomeProcurador:nomeDe(msg),escondidos:[],achados:[]}; salvar(chat,e);
    await responder(sock,chat,msg,'🙈 *ESCONDE-ESCONDE*\n*'+nomeDe(msg)+'* é o procurador! Quem vai se esconder: $escondeesconde esconder\nProcurador acha com: $escondeesconde achar @pessoa'); return; }
  if(arg==='esconder'){ if(quem(msg)===e.procurador){await responder(sock,chat,msg,'Você é o procurador! Conta até 30...');return;}
    if(e.escondidos.some(j=>j.id===quem(msg))){await responder(sock,chat,msg,'Você já está escondido! 🤫');return;}
    e.escondidos.push({id:quem(msg),nome:nomeDe(msg)}); salvar(chat,e);
    await responder(sock,chat,msg,'🤫 *'+nomeDe(msg)+'* se escondeu! ('+e.escondidos.length+' escondidos)'); return; }
  if(arg==='achar'){ if(quem(msg)!==e.procurador){await responder(sock,chat,msg,'Só o procurador ('+e.nomeProcurador+') acha!');return;}
    const alvoInfo=await resolverAlvo(sock,msg,args.slice(1),'');
    if(!alvoInfo.temAlvo){await responder(sock,chat,msg,'Ache alguém: $escondeesconde achar @pessoa');return;}
    const achado=e.escondidos.find(j=>j.id===alvoInfo.jid||norm(j.nome)===norm(alvoInfo.texto.replace('@','')));
    if(!achado){await responder(sock,chat,msg,'Essa pessoa não está escondida (ou já foi achada)!');return;}
    e.escondidos=e.escondidos.filter(j=>j.id!==achado.id); e.achados.push(achado.nome);
    if(e.escondidos.length===0){ salvar(chat,null);
      await responder(sock,chat,msg,'🎉 *'+achado.nome+'* foi o último achado! *'+e.nomeProcurador+'* achou todo mundo!'); return; }
    salvar(chat,e);
    await responder(sock,chat,msg,'👀 *Achei '+achado.nome+'!* Faltam '+e.escondidos.length+' escondido(s).'); return; }
  await responder(sock,chat,msg,'🙈 Procurador: *'+e.nomeProcurador+'* • Escondidos: '+e.escondidos.length+' • Achados: '+e.achados.length);

 }};
