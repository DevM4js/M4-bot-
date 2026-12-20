// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="xadrezmate2";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"xadrezmate2",aliases:[],description:"Mate em 2: ache o primeiro lance",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Brancas: Dama em D1, Torre em E1. Rei preto em E8 sozinho na coluna E. Primeiro lance forte? (ex.: Te1-e8 não; pense em xeque) Responda: Dd8+", "Dd8+", "Dama vai à última fileira com xeque"], ["Brancas: Dama em H5, Bispo em C4. Rei preto em E8, peão em F7. Mate clássico em 1 na verdade: qual lance? Responda: Dxf7#", "Dxf7#", "Mate do pastor"], ["Brancas: Torre em A1, Rei preto em H8, peões pretos em G7 e H7. Torre vai para... Responda: Ta8+", "Ta8+", "Xeque na última fileira"], ["Brancas: Dama em G6, Rei preto em H8, peão em G7. Lance de mate? Responda: Dg7#", "Dg7#", "Dama captura com mate"], ["Brancas: Cavalo em F7 ataca D8 e H8. Rei preto em H8. Cavalo vai para... Responda: Ch6", "Ch6", "Ameaça mate descoberto clássico"], ["Brancas: Dama em E6, Rei preto em G8, peões F7 G7 H7. Dama captura... Responda: Dxf7", "Dxf7", "Abre a casa do rei"], ["Brancas: Torre em D7, Rei preto em E8. Torre captura em... Responda: Td8+", "Td8+", "Última fileira"], ["Brancas: Bispo em B3 mira F7, Dama em H5. Rei preto E8. Dama captura F7 é mate em 1. Responda: Dxf7#", "Dxf7#", "Pastor"], ["Brancas: Dama em A4, Rei preto em E8, peão em E7. Dama dá xeque em... Responda: Da8+", "Da8+", "Diagonal da última fileira"], ["Brancas: Torre em H1, Rei preto em H8, coluna H aberta. Lance? Responda: Th8+", "Th8+", "Torre sobe a coluna"], ["Brancas: Cavalo em G5, Dama em D1 mira H5. Rei preto G8. Cavalo ameaça H7. Responda: Ch7", "Ch7", "Ameaça mate"], ["Brancas: Dama em F3, Rei preto em G8, peão em F7. Dama captura... Responda: Dxf7", "Dxf7", "Abre defesa"], ["Brancas: Torre em E1, Rei preto em E8, peão em E7. Torre captura... Responda: Txe7+", "Txe7+", "Xeque na coluna"], ["Brancas: Bispo em G6, Rei preto em H8, peão em H7. Bispo captura... Responda: Bxh7", "Bxh7", "Abre a coluna H"], ["Brancas: Dama em B3 mira F7, Bispo em C4 também. Rei preto E8. Dama captura F7. Responda: Dxf7#", "Dxf7#", "Mate apoiado"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR ♟️ *MATE EM 2**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'♟️ *MATE EM 2*\n\n'+item[0]+'\n\nResponda o lance na notação indicada na pergunta.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'♟️ *MATE EM 2*\n\n'+BANCO[i][0]+'\n\nResponda o lance na notação indicada na pergunta.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
