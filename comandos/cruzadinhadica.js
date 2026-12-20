// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="cruzadinhadica";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"cruzadinhadica",aliases:[],description:"Palavra cruzada: acerte a palavra pela dica",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Dica: capital do Brasil (8 letras)", "Brasília", "Inaugurada em 1960"], ["Dica: maior planeta do sistema solar (7 letras)", "Júpiter", "Gigante gasoso"], ["Dica: instrumento de cordas com 6 cordas (6 letras)", "violão", "Muito usado no samba"], ["Dica: animal que é o melhor amigo do homem (8 letras)", "cachorro", "Late e abana o rabo"], ["Dica: estação mais quente do ano (5 letras)", "verão", "Praia e calor"], ["Dica: metal amarelo precioso (4 letras)", "ouro", "Vale muito"], ["Dica: órgão que bombeia o sangue (7 letras)", "coração", "Bate sem parar"], ["Dica: país do tango (9 letras)", "Argentina", "Vizinho do Brasil"], ["Dica: bebida feita de uvas fermentadas (5 letras)", "vinho", "Tinto ou branco"], ["Dica: maior oceano do mundo (8 letras)", "Pacífico", "Banhe a Ásia e a América"], ["Dica: esporte com rede, raquete e bolinha amarela (5 letras)", "tênis", "Grand Slam"], ["Dica: satélite natural da Terra (3 letras)", "Lua", "Fases: cheia, nova..."], ["Dica: fruta que deu nome a uma empresa de tecnologia (4 letras)", "maçã", "Apple em inglês"], ["Dica: veículo de duas rodas sem motor (9 letras)", "bicicleta", "Pedalar"], ["Dica: profissional que apaga incêndios (8 letras)", "bombeiro", "Caminhão vermelho"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR ✏️ *CRUZADINHA**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'✏️ *CRUZADINHA*\n\n'+item[0]+'\n\nAcerte a palavra da dica (vale com ou sem acento).\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'✏️ *CRUZADINHA*\n\n'+BANCO[i][0]+'\n\nAcerte a palavra da dica (vale com ou sem acento).\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
