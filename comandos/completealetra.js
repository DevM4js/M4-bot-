// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="completealetra";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"completealetra",aliases:[],description:"Complete o trecho famoso da música",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["\"Evidências\": E nessa loucura de dizer que não te quero, vou negando as...", "aparências", "Chitãozinho & Xororó"], ["\"Garota de Ipanema\": Olha que coisa mais linda, mais cheia de...", "graça", "Bossa nova"], ["\"Aquarela\": Numa folha qualquer eu desenho um sol...", "amarelo", "Toquinho"], ["\"É o amor\": É o amor que mexe com minha cabeça e me deixa...", "assim", "Zezé Di Camargo"], ["\"Sozinho\": Às vezes no silêncio da noite eu fico imaginando nós...", "dois", "Caetano Veloso"], ["\"Anunciação\": Tu vens, tu vens, eu já escuto os teus...", "sinais", "Alceu Valença"], ["\"Pais e Filhos\": É preciso amar as pessoas como se não houvesse...", "amanhã", "Legião Urbana"], ["\"Tempo Perdido\": Todos os dias quando acordo não tenho mais o tempo que...", "passou", "Legião Urbana"], ["\"Malandragem\": Quem sabe eu ainda sou uma garotinha esperando o ônibus da...", "escola", "Cássia Eller"], ["\"Faroeste Caboclo\": Não tinha medo o tal João de Santo Cristo era o que todos diziam quando ele se...", "perdeu", "Legião Urbana"], ["\"Como Nossos Pais\": Minha dor é perceber que apesar de termos feito tudo o que fizemos, ainda somos os...", "mesmos", "Elis Regina"], ["\"O Bêbado e a Equilibrista\": Caía a tarde feito um viaduto e um bêbado trajando luto me lembrou...", "Carlitos", "Elis Regina"], ["\"Carinhoso\": Meu coração, não sei por que, bate feliz quando te...", "vê", "Pixinguinha"], ["\"Asa Branca\": Quando olhei a terra ardendo qual fogueira de São...", "João", "Luiz Gonzaga"], ["\"Chega de Saudade\": Vai minha tristeza e diz a ela que sem ela não pode...", "ser", "João Gilberto"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🎤 *COMPLETE A LETRA**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'🎤 *COMPLETE A LETRA*\n\n'+item[0]+'\n\nComplete com a palavra que falta no trecho.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🎤 *COMPLETE A LETRA*\n\n'+BANCO[i][0]+'\n\nComplete com a palavra que falta no trecho.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
