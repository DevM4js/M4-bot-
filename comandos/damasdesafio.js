// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="damasdesafio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"damasdesafio",aliases:[],description:"Desafio de damas: ache a captura",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Sua pedra em C3, adversária em D4, casa E5 livre. Para onde você captura? (ex.: E5)", "E5", "Pule por cima da D4"], ["Sua pedra em B2, adversária em C3, D4 livre. Destino da captura?", "D4", "Diagonal"], ["Sua pedra em E5, adversária em D6, C7 livre. Destino?", "C7", "Para trás também captura nas damas brasileiras"], ["Sua pedra em A1, adversária em B2, C3 livre. Destino?", "C3", "Diagonal subindo"], ["Sua pedra em F6, adversária em G7, H8 livre. Destino?", "H8", "Chega na última casa e vira dama"], ["Sua pedra em D4, adversárias em E5 e G7, casas F6 e H8 livres. Captura dupla termina onde?", "H8", "Duas capturas seguidas"], ["Sua pedra em C5, adversária em D4, E3 livre. Destino?", "E3", "Diagonal descendo"], ["Sua pedra em G3, adversária em F4, E5 livre. Destino?", "E5", "Para a esquerda e cima"], ["Sua pedra em B6, adversária em C5, D4 livre. Destino?", "D4", "Diagonal"], ["Sua pedra em H2, adversária em G3, F4 livre. Destino?", "F4", "Diagonal"], ["Sua dama em A1, adversária em D4, casas além livres. Dama anda quantas casas na diagonal? Responda: várias", "várias", "Dama voa na diagonal"], ["Sua pedra em E1, adversária em F2, G3 livre. Destino?", "G3", "Diagonal"], ["Sua pedra em D6, adversária em E7, F8 livre. Destino?", "F8", "Vira dama"], ["Sua pedra em F2, adversária em E3, D4 livre. Destino?", "D4", "Diagonal"], ["Sua pedra em C7, adversária em D6, E5 livre. Destino?", "E5", "Diagonal descendo"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR ⚫ *DAMAS: CAPTURE!**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'⚫ *DAMAS: CAPTURE!*\n\n'+item[0]+'\n\nResponda a casa de destino da captura.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'⚫ *DAMAS: CAPTURE!*\n\n'+BANCO[i][0]+'\n\nResponda a casa de destino da captura.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
