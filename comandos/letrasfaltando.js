// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="letrasfaltando";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"letrasfaltando",aliases:[],description:"Complete a palavra com as letras que faltam",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=[["Complete: B_RB_LETA (inseto colorido)", "borboleta", "Voa no jardim"], ["Complete: C_MP_TAD_R (máquina)", "computador", "Você usa pra trabalhar"], ["Complete: G_T_RRA (instrumento)", "guitarra", "Rock"], ["Complete: _SC_LA (onde estuda)", "escola", "Alunos e professores"], ["Complete: P_RAL_LEPÍPEDO (sólido)", "paralelepípedo", "Geometria"], ["Complete: T_L_F_NE (liga pra alguém)", "telefone", "Alô?"], ["Complete: C_R_CÃO (bate no peito)", "coração", "Órgão"], ["Complete: B_C_CL_TA (pedala)", "bicicleta", "Duas rodas"], ["Complete: M_NT_NHA (alto)", "montanha", "Pico"], ["Complete: CH_C_LATE (doce)", "chocolate", "Cacau"], ["Complete: _V_ÃO (voa)", "avião", "Aeroporto"], ["Complete: PR_F_SS_R (ensina)", "professor", "Sala de aula"], ["Complete: G_L_D_IRA (gela comida)", "geladeira", "Cozinha"], ["Complete: B_BL_OTECA (livros)", "biblioteca", "Silêncio!"], ["Complete: C_CH_RRO (melhor amigo)", "cachorro", "Late"]];
  let e=estado(chat)||{atual:null,pontos:{}};
  const texto=args.join(' ').trim(); const arg=norm(texto);
  if(arg==='placar'){ const l=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,10).map((x,i)=>(i+1)+'º '+x[0]+' — '+x[1]+' pts');
    await responder(sock,chat,msg,'🏆 *PLACAR 🔤 *LETRAS FALTANDO**\n'+(l.join('\n')||'Ninguém pontuou ainda!')); return; }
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
    await responder(sock,chat,msg,'🔤 *LETRAS FALTANDO*\n\n'+item[0]+'\n\nResponda a palavra completa.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir • $'+CHAVE+' placar'); return; }
  const i=Math.floor(Math.random()*BANCO.length); e.atual={i}; salvar(chat,e);
  await responder(sock,chat,msg,'🔤 *LETRAS FALTANDO*\n\n'+BANCO[i][0]+'\n\nResponda a palavra completa.\nResponda: $'+CHAVE+' <sua resposta> • $'+CHAVE+' dica • $'+CHAVE+' desistir');

 }};
