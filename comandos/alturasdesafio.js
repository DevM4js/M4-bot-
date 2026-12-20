// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="alturasdesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"alturasdesafio",aliases:[],description:"Adivinhe a altura de lugares famosos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Altura do Cristo Redentor, só a estátua (metros)?", 30, 25], ["Altura da Torre Eiffel (metros)?", 330, 15], ["Altura do Monte Everest (metros)?", 8849, 5], ["Altura do Pico da Neblina, maior do Brasil (metros)?", 2995, 15], ["Altura do prédio mais alto do mundo, Burj Khalifa (metros)?", 828, 15], ["Altura das Cataratas do Iguaçu, maior queda (metros)?", 82, 25], ["Altura de uma girafa adulta (metros)?", 5, 30], ["Altura da Estátua da Liberdade, só a estátua (metros)?", 46, 25], ["Altura do Pão de Açúcar (metros)?", 396, 25], ["Profundidade da Fossa das Marianas (metros)?", 10935, 15], ["Altura de um prédio de 10 andares (metros)?", 30, 30], ["Altura da Torre de Pisa (metros)?", 57, 25]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim();
  if(norm(texto)==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🏔️ *QUE ALTURA?**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
  if(texto && e.atual){
    const palpite=parseFloat(texto.replace(/\./g,'').replace(',','.'));
    if(isNaN(palpite)){ await responder(sock,chat,msg,'Manda só o número do palpite, ex.: $'+CHAVE+' 1500'); return; }
    const item=BANCO[e.atual.i]; const real=item[1]; const erro=Math.abs(palpite-real)/real*100; const eu=nomeDe(msg);
    let pts=0; if(erro<=item[2]) pts=20; else if(erro<=item[2]*2.5) pts=10; else if(erro<=item[2]*5) pts=5;
    e.pontos[eu]=(e.pontos[eu]||0)+pts; e.atual=null; salvar(chat,e);
    await responder(sock,chat,msg,(pts?'🎯':'😅')+' *'+eu+'* chutou '+palpite.toLocaleString('pt-BR')+' metros\nO valor real: *'+real.toLocaleString('pt-BR')+' metros* (erro de '+erro.toFixed(1)+'%)\n'+(pts?('+'+pts+' pts! Total: '+e.pontos[eu]):'Fora da faixa de pontos dessa vez.')+'\nManda $'+CHAVE+' pra outra!'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🏔️ *QUE ALTURA?*\n\n'+BANCO[i][0]+'\n\nChute um número: $'+CHAVE+' <número> metros\nQuanto mais perto, mais pontos (20/10/5). $'+CHAVE+' placar mostra o ranking.');

 }};
