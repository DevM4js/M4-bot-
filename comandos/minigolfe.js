// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="minigolfe";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"minigolfe",aliases:[],description:"Minigolfe: tacadas com força e vento",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(!e||arg==='novo'){ e={distancia:30+Math.floor(Math.random()*40),tacadas:0,buraco:1,total:0}; salvar(chat,e);
    await responder(sock,chat,msg,'⛳ *MINIGOLFE* — buraco 1\nO buraco está a *'+e.distancia+'m*.\nTacada com força de 1 a 10 (cada força anda ~8m, com vento): $minigolfe 6'); return; }
  const forca=parseInt(args[0]);
  if(!(forca>=1&&forca<=10)){ await responder(sock,chat,msg,'⛳ Faltam '+e.distancia+'m. Tacada: $minigolfe <força 1-10>'); return; }
  e.tacadas++;
  const vento=Math.floor(Math.random()*7)-3;
  const andou=Math.max(1,forca*8+vento);
  e.distancia-=andou;
  let textoMsg='⛳ Tacada força '+forca+' andou '+andou+'m'+(vento?' (vento '+(vento>0?'+':'')+vento+'m)':'')+'. ';
  if(Math.abs(e.distancia)<=2){ e.total+=e.tacadas;
    if(e.buraco>=3){ const total=e.total; salvar(chat,null);
      await responder(sock,chat,msg,textoMsg+'🎉 *No buraco!*\n🏆 Fim do minigolfe: '+total+' tacadas em 3 buracos!'); return; }
    e.buraco++; e.tacadas=0; e.distancia=30+Math.floor(Math.random()*40); salvar(chat,e);
    await responder(sock,chat,msg,textoMsg+'🎉 *No buraco!* Próximo buraco ('+e.buraco+'/3) a '+e.distancia+'m.'); return; }
  if(e.distancia<0){ textoMsg+='Passou '+Math.abs(e.distancia)+'m do buraco! Volta pra trás.'; e.distancia=Math.abs(e.distancia); }
  else textoMsg+='Faltam '+e.distancia+'m.';
  salvar(chat,e);
  await responder(sock,chat,msg,textoMsg);

 }};
