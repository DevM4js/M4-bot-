// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="mitosouverdade";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"mitosouverdade",aliases:[],description:"Mito ou verdade sobre o dia a dia",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Engolir chiclete fica 7 anos no estômago: mito ou verdade?", "mito", "Ele sai na digestão"], ["Cenoura melhora muito a visão noturna: mito ou verdade?", "mito", "Ajuda na saúde dos olhos, sem milagre"], ["Cabelo cresce mais grosso depois de raspar: mito ou verdade?", "mito", "É impressão da ponta cortada"], ["Beber água gelada faz mal pra garganta sempre: mito ou verdade?", "mito", "Depende da pessoa"], ["Estalar os dedos causa artrite: mito ou verdade?", "mito", "Estudos não confirmam"], ["O açúcar deixa criança hiperativa: mito ou verdade?", "mito", "Evidência fraca"], ["Usar celular no posto pode explodir tudo: mito ou verdade?", "mito", "Risco é baixíssimo; a regra é precaução"], ["Ler no escuro estraga a vista pra sempre: mito ou verdade?", "mito", "Cansa, mas não danifica permanentemente"], ["Comer à noite engorda mais que de dia: mito ou verdade?", "mito", "Importa o total do dia"], ["Açúcar mascavo é muito mais saudável que o branco: mito ou verdade?", "mito", "Diferença nutricional pequena"], ["Dormir pouco afeta a memória: mito ou verdade?", "verdade", "Sono consolida memória"], ["Exercício melhora o humor: mito ou verdade?", "verdade", "Endorfina e sono"], ["Protetor solar precisa reaplicar: mito ou verdade?", "verdade", "Sai com suor e água"], ["Beber água ajuda os rins: mito ou verdade?", "verdade", "Hidratação adequada"], ["Fumar prejudica quem está perto: mito ou verdade?", "verdade", "Fumo passivo"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🧐 *MITO OU VERDADE?**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'🧐 *MITO OU VERDADE?*\n\n'+item[0]+'\n\nResponda: mito ou verdade.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🧐 *MITO OU VERDADE?*\n\n'+BANCO[i][0]+'\n\nResponda: mito ou verdade.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
