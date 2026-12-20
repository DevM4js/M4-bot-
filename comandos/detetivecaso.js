// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="detetivecaso";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"detetivecaso",aliases:[],description:"Caso de detetive: colete pistas e acuse o culpado",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const CASOS=[
   {titulo:'O bolo sumido da festa',suspeitos:['Ana','Bruno','Carla','Diego'],culpado:'Carla',
    pistas:['Havia migalhas de chocolate no corredor.','Bruno estava jogando videogame a festa toda, com testemunhas.','Ana é alérgica a chocolate.','Diego chegou depois que o bolo sumiu.','No bolso de Carla tinha um guardanapo com glacê.']},
   {titulo:'O sumiço do controle remoto',suspeitos:['Mãe','Pai','Filho','Vó'],culpado:'Vó',
    pistas:['O controle estava na sala às 19h.','O Pai dormiu no sofá às 19h30.','O Filho estava na escola.','A Mãe estava cozinhando.','A Vó adora novela e esconde o controle pra ninguém mudar de canal.']},
   {titulo:'A bicicleta riscada',suspeitos:['Pedro','Lucas','Marina','Rafael'],culpado:'Lucas',
    pistas:['O risco é de tinta azul.','Pedro não tem bicicleta.','Marina estava viajando.','Rafael usa tinta vermelha.','Lucas estacionou a bike azul colada na vítima.']}];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(!e||arg==='novo'){ const i=Math.floor(Math.random()*CASOS.length); e={caso:i,pistas:0}; salvar(chat,e);
    const c=CASOS[i];
    await responder(sock,chat,msg,'🕵️ *CASO: '+c.titulo+'*\nSuspeitos: '+c.suspeitos.join(', ')+'\nPeça pistas: $detetivecaso pista\nAcuse: $detetivecaso acusar <nome>'); return; }
  const c=CASOS[e.caso];
  if(arg==='pista'){ if(e.pistas>=c.pistas.length){await responder(sock,chat,msg,'Sem mais pistas! Hora de acusar: $detetivecaso acusar <nome>');return;}
    const pista=c.pistas[e.pistas]; e.pistas++; salvar(chat,e);
    await responder(sock,chat,msg,'🔎 Pista '+e.pistas+'/'+c.pistas.length+': '+pista); return; }
  if(arg==='acusar'){ const acusado=args.slice(1).join(' ').trim();
    if(norm(acusado)===norm(c.culpado)){ salvar(chat,null);
      await responder(sock,chat,msg,'🎉 *Caso resolvido por '+nomeDe(msg)+'!* O culpado era *'+c.culpado+'* com '+e.pistas+' pista(s).'); }
    else await responder(sock,chat,msg,'❌ Não foi '+acusado+'... pede mais pistas e pensa de novo!'); return; }
  await responder(sock,chat,msg,'🕵️ *'+c.titulo+'* — suspeitos: '+c.suspeitos.join(', ')+'\n$detetivecaso pista • $detetivecaso acusar <nome>');

 }};
