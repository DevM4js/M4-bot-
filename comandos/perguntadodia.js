// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="perguntadodia";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"perguntadodia",aliases:[],description:"Pergunta do dia pro grupo responder",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const PERGUNTAS=['Qual foi a melhor coisa que aconteceu com você essa semana?','Se pudesse aprender qualquer habilidade instantaneamente, qual seria?','Qual comida você comeria todo dia sem enjoar?','Qual foi o melhor conselho que já recebeu?','Se pudesse viajar pra qualquer lugar amanhã, pra onde iria?','Qual música não sai da sua cabeça ultimamente?','O que você faria com um dia a mais na semana?','Qual é sua memória favorita de infância?','Se o grupo montasse uma banda, quem tocaria o quê?','Qual pequena coisa te deixa feliz na hora?'];
  const hoje=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo'}).format(new Date());
  const indice=[...hoje].reduce((a,c)=>a+c.charCodeAt(0),0)%PERGUNTAS.length;
  let e=estado(chat)||{dia:'',respostas:[]};
  if(e.dia!==hoje)e={dia:hoje,respostas:[]};
  const texto=args.join(' ').trim(); const arg=norm(args[0]||'');
  if(arg==='ver'){ await responder(sock,chat,msg,'💬 *'+PERGUNTAS[indice]+'*\n'+(e.respostas.map(r=>'• '+r).join('\n')||'Ninguém respondeu ainda!')); return; }
  if(texto){ e.respostas.push(nomeDe(msg)+': '+texto); salvar(chat,e);
    await responder(sock,chat,msg,'💬 Resposta de '+nomeDe(msg)+' registrada! ('+e.respostas.length+' hoje — $perguntadodia ver)'); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'💬 *PERGUNTA DO DIA*\n'+PERGUNTAS[indice]+'\n\nResponda: $perguntadodia <sua resposta>');

 }};
