// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="precosdesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"precosdesafio",aliases:[],description:"Adivinhe o preço aproximado das coisas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quanto custa, em média, um iPhone novo de entrada no Brasil (reais)?", 4500, 25], ["Quanto custa um carro popular zero km no Brasil (reais)?", 80000, 25], ["Quanto custa 1 kg de picanha no mercado (reais)?", 90, 35], ["Quanto custa um ingresso de cinema inteira (reais)?", 35, 40], ["Quanto custa um tênis de corrida de marca (reais)?", 600, 40], ["Quanto custa uma bicicleta simples (reais)?", 900, 40], ["Quanto custa um notebook básico novo (reais)?", 2800, 30], ["Quanto custa uma pizza grande de delivery (reais)?", 70, 35], ["Quanto custa um litro de gasolina (reais)?", 6, 25], ["Quanto custa um videogame de nova geração (reais)?", 3800, 25], ["Quanto custa uma geladeira frost free simples (reais)?", 3200, 30], ["Quanto custa um corte de cabelo masculino simples (reais)?", 40, 50]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim();
  if(norm(texto)==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 💰 *QUANTO CUSTA?**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
  if(texto && e.atual){
    const palpite=parseFloat(texto.replace(/\./g,'').replace(',','.'));
    if(isNaN(palpite)){ await responder(sock,chat,msg,'Manda só o número do palpite, ex.: $'+CHAVE+' 1500'); return; }
    const item=BANCO[e.atual.i]; const real=item[1]; const erro=Math.abs(palpite-real)/real*100; const eu=nomeDe(msg);
    let pts=0; if(erro<=item[2]) pts=20; else if(erro<=item[2]*2.5) pts=10; else if(erro<=item[2]*5) pts=5;
    e.pontos[eu]=(e.pontos[eu]||0)+pts; e.atual=null; salvar(chat,e);
    await responder(sock,chat,msg,(pts?'🎯':'😅')+' *'+eu+'* chutou '+palpite.toLocaleString('pt-BR')+' reais\nO valor real: *'+real.toLocaleString('pt-BR')+' reais* (erro de '+erro.toFixed(1)+'%)\n'+(pts?('+'+pts+' pts! Total: '+e.pontos[eu]):'Fora da faixa de pontos dessa vez.')+'\nManda $'+CHAVE+' pra outra!'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'💰 *QUANTO CUSTA?*\n\n'+BANCO[i][0]+'\n\nChute um número: $'+CHAVE+' <número> reais\nQuanto mais perto, mais pontos (20/10/5). $'+CHAVE+' placar mostra o ranking.');

 }};
