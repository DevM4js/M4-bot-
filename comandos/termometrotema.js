// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="termometrotema";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"termometrotema",aliases:[],description:"Termômetro do grupo: nota de 0 a 10 pra um tema",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const TEMAS=['pizza de calabresa','segunda-feira','funk','sertanejo','filme de terror','academia às 6h','chuva no fim de semana','açaí com leite ninho','futebol de domingo','trabalhar de casa'];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='novo'||!e){ e={tema:sorteia(TEMAS),notas:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🌡️ *TERMÔMETRO DO GRUPO*\nTema: *'+e.tema+'*\nDê sua nota de 0 a 10: $termometrotema 8\n$termometrotema resultado mostra a média'); return; }
  if(arg==='resultado'){ const vals=Object.values(e.notas); if(!vals.length){await responder(sock,chat,msg,'Ninguém deu nota ainda!');return;}
    const media=(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1);
    await responder(sock,chat,msg,'🌡️ *'+e.tema+'*: média *'+media+'/10* ('+vals.length+' votos)\n'+'🔥'.repeat(Math.round(media))+'\n$termometrotema novo pra outro tema'); return; }
  const n=parseFloat((args[0]||'').replace(',','.'));
  if(isNaN(n)||n<0||n>10){ await responder(sock,chat,msg,'🌡️ Tema: *'+e.tema+'* — dê nota de 0 a 10: $termometrotema 8'); return; }
  e.notas[quem(msg)]=n; salvar(chat,e);
  await responder(sock,chat,msg,'🌡️ Nota '+n+' de '+nomeDe(msg)+' registrada pra *'+e.tema+'*!');

 }};
