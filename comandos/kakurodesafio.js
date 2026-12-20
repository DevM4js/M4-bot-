// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="kakurodesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"kakurodesafio",aliases:[],description:"Kakuro: ache os dígitos que somam o alvo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const PUZZLES=[
   {dica:'Dois dígitos diferentes somam 16, um é o dobro do outro menos 2. Quais são? (ex.: 6 e 10)',resposta:'6 e 10'},
   {dica:'Três dígitos diferentes somam 12 e o maior é 6. Os outros dois somam quanto?',resposta:'6'},
   {dica:'Dois dígitos somam 9 e diferem por 3. Quais são? (menor e maior)',resposta:'3 e 6'},
   {dica:'Dois dígitos diferentes somam 17. Um deles é 8. Qual é o outro?',resposta:'9'},
   {dica:'Três dígitos iguais somam 21. Qual é cada um?',resposta:'7'},
   {dica:'Dois dígitos somam 13 e o produto é 36. Quais são? (menor e maior)',resposta:'4 e 9'},
   {dica:'Dois dígitos diferentes somam 16, ambos ímpares e um é 7. Qual é o outro?',resposta:'9'},
   {dica:'Quatro dígitos somam 20, todos iguais. Qual é cada um?',resposta:'5'}];
  let e=estado(chat); const texto=args.join(' ').trim();
  if(!e||norm(texto)==='novo'){ const i=Math.floor(Math.random()*PUZZLES.length); e={i}; salvar(chat,e);
    await responder(sock,chat,msg,'🔢 *KAKURO*\n'+PUZZLES[i].dica+'\nResponda: $kakurodesafio <resposta>'); return; }
  if(norm(texto)===norm(PUZZLES[e.i].resposta)){ salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *'+nomeDe(msg)+' resolveu o kakuro!* Manda $kakurodesafio pra outro.'); return; }
  await responder(sock,chat,msg,'❌ Não fecha a soma... tenta de novo!');

 }};
