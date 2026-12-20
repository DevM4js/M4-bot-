// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="quemsoueu";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"quemsoueu",aliases:[],description:"Adivinhe quem sou eu pelas pistas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Nasci em Santos, joguei com a camisa 10 e sou chamado de Rei do Futebol.", "Pelé", "Três Copas do Mundo"], ["Pintei a Mona Lisa e estudei anatomia, voo e engenharia.", "Leonardo da Vinci", "Renascimento italiano"], ["Fui a primeira mulher a ganhar dois prêmios Nobel em áreas diferentes.", "Marie Curie", "Radioatividade"], ["Escrevi Dom Casmurro e criei a Capitu.", "Machado de Assis", "Maior nome da literatura brasileira"], ["Fiz o primeiro voo com o 14-Bis em Paris.", "Santos Dumont", "Pai da aviação"], ["Cantei Garota de Ipanema e sou pai da bossa nova com Vinicius.", "Tom Jobim", "Bossa nova"], ["Desenhei a arquitetura de Brasília com curvas de concreto.", "Oscar Niemeyer", "Catedral de Brasília"], ["Fui piloto brasileiro tricampeão de Fórmula 1.", "Ayrton Senna", "Capacete amarelo"], ["Pintei Abaporu e liderei o modernismo brasileiro.", "Tarsila do Amaral", "Semana de 22"], ["Inventei a lâmpada comercial e o fonógrafo.", "Thomas Edison", "Inventor americano"], ["Escrevi a teoria da evolução por seleção natural.", "Charles Darwin", "Viagem no Beagle"], ["Fui rainha do Egito e me relacionei com César e Marco Antônio.", "Cleópatra", "Última faraó"], ["Criei a Turma da Mônica.", "Mauricio de Sousa", "Quadrinhos brasileiros"], ["Fui o primeiro homem a pisar na Lua.", "Neil Armstrong", "Apollo 11"], ["Compus a Nona Sinfonia já quase surdo.", "Beethoven", "Ode à Alegria"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🕵️ *QUEM SOU EU?**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
  if(arg==='dica'){ if(!e.atual){await responder(sock,chat,msg,'Nenhuma rodada aberta. Manda $'+CHAVE+' pra começar!');return;}
    await responder(sock,chat,msg,'💡 Dica: '+BANCO[e.atual.i][2]); return; }
  if(arg==='desistir'){ if(!e.atual){await responder(sock,chat,msg,'Nenhuma rodada aberta.');return;}
    const r=BANCO[e.atual.i][1]; e.atual=null; salvar(chat,e);
    await responder(sock,chat,msg,'🏳️ Rodada encerrada! A resposta era: *'+r+'*\nManda $'+CHAVE+' pra outra.'); return; }
  if(texto && e.atual){
    const item=BANCO[e.atual.i];
    if(arg===norm(item[1])){ const eu=nomeDe(msg); e.pontos[eu]=(e.pontos[eu]||0)+10; e.atual=null; salvar(chat,e);
      await responder(sock,chat,msg,'🎉 *'+eu+' acertou!* Era *'+item[1]+'* (+10 pts, total '+e.pontos[eu]+')\nManda $'+CHAVE+' pra próxima rodada!'); }
    else await responder(sock,chat,msg,'❌ Não é isso... tenta de novo! ($'+CHAVE+' dica se travar)');
    return; }
  if(e.atual && !texto){ const item=BANCO[e.atual.i];
    await responder(sock,chat,msg,'🕵️ *QUEM SOU EU?*\n\n'+item[0]+'\n\nLeia as pistas e diga quem é a pessoa.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🕵️ *QUEM SOU EU?*\n\n'+BANCO[i][0]+'\n\nLeia as pistas e diga quem é a pessoa.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
