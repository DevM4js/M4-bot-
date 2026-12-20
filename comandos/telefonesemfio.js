// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="telefonesemfio";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"telefonesemfio",aliases:[],description:"Telefone sem fio: a frase passa de PV em PV",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const FRASES=['o gato comeu o peixe da vizinha','amanhã tem churrasco na casa do primo','a bicicleta azul quebrou no meio da ladeira','o professor passou prova surpresa na sexta','a vó fez bolo de cenoura com chocolate'];
  let e=estado('global')||{jogadores:[],fase:'cadastro'}; const arg=norm(args[0]||'');
  if(arg==='entrar'){ if(e.fase!=='cadastro'){await responder(sock,chat,msg,'Partida já começou!');return;}
    if(e.jogadores.some(j=>j.id===quem(msg))){await responder(sock,chat,msg,'Você já entrou!');return;}
    e.jogadores.push({id:quem(msg),nome:nomeDe(msg)}); salvar('global',e);
    await responder(sock,chat,msg,'📞 *'+nomeDe(msg)+'* entrou no telefone sem fio! ('+e.jogadores.length+' jogadores, mínimo 3)'); return; }
  if(arg==='iniciar'){ if(e.jogadores.length<3){await responder(sock,chat,msg,'Precisa de pelo menos 3 jogadores!');return;}
    e.fase='jogo'; e.grupo=chat; e.vez=0; e.original=sorteia(FRASES); e.atual=e.original; salvar('global',e);
    try{ await sock.sendMessage(e.jogadores[0].id,{text:'📞 *TELEFONE SEM FIO*\nA frase é: *'+e.original+'*\nPasse pra frente do seu jeito, no PV do bot: $telefonesemfio passar <frase>'}); }catch(err){}
    await responder(sock,chat,msg,'📞 *Telefone sem fio começou!* Mandei a frase no PV do primeiro jogador. Cada um passa no PV do bot com $telefonesemfio passar <frase>. No fim eu revelo aqui!'); return; }
  if(arg==='passar'){ if(e.fase!=='jogo'){await responder(sock,chat,msg,'Nenhuma partida rolando.');return;}
    const daVez=e.jogadores[e.vez];
    if(quem(msg)!==daVez.id){ await responder(sock,chat,msg,'Não é sua vez no telefone sem fio!'); return; }
    const frase=args.slice(1).join(' ').trim();
    if(frase.length<3){ await responder(sock,chat,msg,'Passe a frase: $telefonesemfio passar <frase>'); return; }
    e.atual=frase; e.vez++;
    if(e.vez>=e.jogadores.length){ const original=e.original, final=e.atual, grupo=e.grupo; salvar('global',null);
      await sock.sendMessage(grupo,{text:'📞 *TELEFONE SEM FIO — RESULTADO*\nFrase original: *'+original+'*\nFrase final: *'+final+'*\n😂 Olha como mudou no caminho!'});
      await responder(sock,chat,msg,'✅ Frase passada! Revelei o resultado no grupo.'); return; }
    salvar('global',e);
    try{ await sock.sendMessage(e.jogadores[e.vez].id,{text:'📞 *TELEFONE SEM FIO*\nChegou pra você: *'+frase+'*\nPasse pra frente no PV do bot: $telefonesemfio passar <frase>'}); }catch(err){}
    await responder(sock,chat,msg,'✅ Frase passada pro próximo jogador!'); return; }
  if(arg==='limpar'){ salvar('global',null); await responder(sock,chat,msg,'📞 Telefone sem fio apagado.'); return; }
  await responder(sock,chat,msg,'📞 *TELEFONE SEM FIO*\n$telefonesemfio entrar (mín. 3) • $telefonesemfio iniciar\nA frase passa de PV em PV e no fim revelo no grupo!');

 }};
