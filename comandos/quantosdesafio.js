// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quantosdesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quantosdesafio",aliases:[],description:"Estimativa: quantos cabem / quantos são?",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Quantos ossos tem um adulto?", 206, 10], ["Quantos países existem no mundo (ONU)?", 193, 10], ["Quantas teclas tem um piano completo?", 88, 15], ["Quantos minutos tem um dia?", 1440, 10], ["Quantas letras tem o alfabeto português?", 26, 10], ["Quantos jogadores um time de futebol leva para uma Copa (elenco)?", 26, 15], ["Quantas casas tem um tabuleiro de xadrez?", 64, 10], ["Quantos dentes permanentes tem um adulto?", 32, 15], ["Quantas semanas tem um ano, aproximadamente?", 52, 10], ["Quantos estados tem o Brasil, contando o DF?", 27, 10], ["Quantas cores tem um arco-íris?", 7, 20], ["Quantos segundos tem uma hora?", 3600, 10]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim();
  if(norm(texto)==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🔢 *QUANTOS SÃO?**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
  if(texto && e.atual){
    const palpite=parseFloat(texto.replace(/\./g,'').replace(',','.'));
    if(isNaN(palpite)){ await responder(sock,chat,msg,'Manda só o número do palpite, ex.: $'+CHAVE+' 1500'); return; }
    const item=BANCO[e.atual.i]; const real=item[1]; const erro=Math.abs(palpite-real)/real*100; const eu=nomeDe(msg);
    let pts=0; if(erro<=item[2]) pts=20; else if(erro<=item[2]*2.5) pts=10; else if(erro<=item[2]*5) pts=5;
    e.pontos[eu]=(e.pontos[eu]||0)+pts; e.atual=null; salvar(chat,e);
    await responder(sock,chat,msg,(pts?'🎯':'😅')+' *'+eu+'* chutou '+palpite.toLocaleString('pt-BR')+' \nO valor real: *'+real.toLocaleString('pt-BR')+' * (erro de '+erro.toFixed(1)+'%)\n'+(pts?('+'+pts+' pts! Total: '+e.pontos[eu]):'Fora da faixa de pontos dessa vez.')+'\nManda $'+CHAVE+' pra outra!'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🔢 *QUANTOS SÃO?*\n\n'+BANCO[i][0]+'\n\nChute um número: $'+CHAVE+' <número> \nQuanto mais perto, mais pontos (20/10/5). $'+CHAVE+' placar mostra o ranking.');

 }};
