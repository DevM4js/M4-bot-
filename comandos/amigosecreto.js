// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="amigosecreto";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"amigosecreto",aliases:[],description:"Amigo secreto com cadastro e sorteio no PV",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{participantes:[]}; const arg=norm(args[0]||'');
  if(arg==='entrar'){ const id=quem(msg);
    if(e.participantes.some(p=>p.id===id)){ await responder(sock,chat,msg,'Você já está no amigo secreto, '+nomeDe(msg)+'! ('+e.participantes.length+' participantes)'); return; }
    e.participantes.push({id,nome:nomeDe(msg)}); salvar(chat,e);
    await responder(sock,chat,msg,'🎁 *'+nomeDe(msg)+'* entrou no amigo secreto! ('+e.participantes.length+' participantes)\nQuem mais? $amigosecreto entrar'); return; }
  if(arg==='lista'){ await responder(sock,chat,msg,'🎁 Participantes ('+e.participantes.length+'): '+(e.participantes.map(p=>p.nome).join(', ')||'ninguém ainda')); return; }
  if(arg==='limpar'){ salvar(chat,null); await responder(sock,chat,msg,'🎁 Amigo secreto apagado.'); return; }
  if(arg==='sortear'){ if(e.participantes.length<3){ await responder(sock,chat,msg,'Precisa de pelo menos 3 participantes! ('+e.participantes.length+' até agora)'); return; }
    let sorteio; let tentativas=0;
    do { sorteio=embaralha(e.participantes); tentativas++; }
    while(sorteio.some((p,i)=>p.id===e.participantes[i].id)&&tentativas<200);
    let enviados=0;
    for(let i=0;i<e.participantes.length;i++){
      try{ await sock.sendMessage(e.participantes[i].id,{text:'🎁 *AMIGO SECRETO*\nVocê tirou: *'+sorteio[i].nome+'*\nNão conta pra ninguém! 🤫'}); enviados++; }catch(err){}
    }
    salvar(chat,null);
    await responder(sock,chat,msg,'🎁 *Sorteio feito!* Mandei no PV de '+enviados+' participante(s) quem cada um tirou. Confere seu privado! 🤫'); return; }
  await responder(sock,chat,msg,'🎁 *AMIGO SECRETO*\n$amigosecreto entrar — participar\n$amigosecreto lista — ver quem entrou\n$amigosecreto sortear — sorteia e manda no PV de cada um (ninguém tira a si mesmo)');

 }};
