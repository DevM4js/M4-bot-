// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="relogioanalogico";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"relogioanalogico",aliases:[],description:"Que horas o relógio mostra?",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Ponteiro pequeno no 3, grande no 12. Que horas? (formato 3:00)", "3:00", "Hora cheia"], ["Ponteiro pequeno entre 6 e 7, grande no 6. Que horas?", "6:30", "Meia hora"], ["Ponteiro pequeno no 12, grande no 3. Que horas?", "12:15", "Quinze minutos"], ["Ponteiro pequeno quase no 9, grande no 9. Que horas?", "8:45", "Quinze para as nove"], ["Ponteiro pequeno no 10, grande no 2. Que horas?", "10:10", "Dez e dez"], ["Ponteiro pequeno entre 1 e 2, grande no 4. Que horas?", "1:20", "Vinte minutos"], ["Ponteiro pequeno no 5, grande no 12. Que horas?", "5:00", "Hora cheia"], ["Ponteiro pequeno entre 7 e 8, grande no 7. Que horas?", "7:35", "Trinta e cinco"], ["Ponteiro pequeno quase no 12, grande no 11. Que horas?", "11:55", "Cinco para meio-dia"], ["Ponteiro pequeno no 2, grande no 6. Que horas?", "2:30", "Duas e meia"], ["Ponteiro pequeno entre 4 e 5, grande no 1. Que horas?", "4:05", "Quatro e cinco"], ["Ponteiro pequeno no 11, grande no 8. Que horas?", "11:40", "Onze e quarenta"], ["Ponteiro pequeno entre 9 e 10, grande no 10. Que horas?", "9:50", "Dez para as dez"], ["Ponteiro pequeno no 1, grande no 12. Que horas?", "1:00", "Uma da tarde/madrugada"], ["Ponteiro pequeno entre 3 e 4, grande no 5. Que horas?", "3:25", "Vinte e cinco"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🕐 *QUE HORAS SÃO?**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'🕐 *QUE HORAS SÃO?*\n\n'+item[0]+'\n\nResponda no formato H:MM (ex.: 6:30).\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🕐 *QUE HORAS SÃO?*\n\n'+BANCO[i][0]+'\n\nResponda no formato H:MM (ex.: 6:30).\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
