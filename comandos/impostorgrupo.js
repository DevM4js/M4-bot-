// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="impostorgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"impostorgrupo",aliases:[],description:"Jogo do impostor: descubra quem não sabe a palavra",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const PALAVRAS=['pizza','praia','futebol','escola','cinema','viagem','churrasco','bicicleta','computador','aniversário','hospital','aeroporto'];
  let e=estado(chat)||{jogadores:[],fase:'cadastro'}; const arg=norm(args[0]||'');
  if(arg==='entrar'){ if(e.fase!=='cadastro'){await responder(sock,chat,msg,'Partida já começou! Espera a próxima.');return;}
    if(e.jogadores.some(j=>j.id===quem(msg))){await responder(sock,chat,msg,'Você já entrou, '+nomeDe(msg)+'!');return;}
    e.jogadores.push({id:quem(msg),nome:nomeDe(msg)}); salvar(chat,e);
    await responder(sock,chat,msg,'🕵️ *'+nomeDe(msg)+'* entrou no Impostor! ('+e.jogadores.length+' jogadores, mínimo 3)'); return; }
  if(arg==='iniciar'){ if(e.jogadores.length<3){await responder(sock,chat,msg,'Precisa de pelo menos 3 jogadores! $impostorgrupo entrar');return;}
    const palavra=sorteia(PALAVRAS); const impostor=sorteia(e.jogadores);
    e.fase='jogo'; e.palavra=palavra; e.impostor=impostor.id; e.votos={}; salvar(chat,e);
    for(const j of e.jogadores){ try{ await sock.sendMessage(j.id,{text:j.id===impostor.id?'🕵️ *IMPOSTOR*\nVocê é o IMPOSTOR! Não sabe a palavra. Disfarce!':'🕵️ *IMPOSTOR*\nA palavra secreta é: *'+palavra+'*\nDê dicas sem entregar!'}); }catch(err){} }
    await responder(sock,chat,msg,'🕵️ *Jogo do Impostor começou!* Mandei no PV de cada um.\nConversem dando dicas da palavra. Depois votem: $impostorgrupo votar <nome>\n$impostorgrupo apurar revela!'); return; }
  if(arg==='votar'){ if(e.fase!=='jogo'){await responder(sock,chat,msg,'Nenhuma partida rolando.');return;}
    const alvo=args.slice(1).join(' ').trim();
    const achado=e.jogadores.find(j=>norm(j.nome)===norm(alvo));
    if(!achado){await responder(sock,chat,msg,'Jogadores: '+e.jogadores.map(j=>j.nome).join(', '));return;}
    e.votos[quem(msg)]=achado.id; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' registrado!'); return; }
  if(arg==='apurar'){ if(e.fase!=='jogo'){await responder(sock,chat,msg,'Nenhuma partida rolando.');return;}
    const cont={}; Object.values(e.votos).forEach(v=>cont[v]=(cont[v]||0)+1);
    const maisVotado=Object.entries(cont).sort((a,b)=>b[1]-a[1])[0];
    const impostor=e.jogadores.find(j=>j.id===e.impostor); const palavra=e.palavra; salvar(chat,null);
    if(!maisVotado){await responder(sock,chat,msg,'Ninguém votou! O impostor era *'+impostor.nome+'* e a palavra era *'+palavra+'*.');return;}
    const acusado=e.jogadores.find(j=>j.id===maisVotado[0]);
    await responder(sock,chat,msg,acusado.id===e.impostor
      ?'🎉 *Vocês pegaram o impostor!* Era *'+impostor.nome+'*. A palavra era *'+palavra+'*.'
      :'😱 *Erraram!* Vocês acusaram '+acusado.nome+', mas o impostor era *'+impostor.nome+'*. A palavra era *'+palavra+'*.'); return; }
  if(arg==='limpar'){ salvar(chat,null); await responder(sock,chat,msg,'🕵️ Impostor apagado.'); return; }
  await responder(sock,chat,msg,'🕵️ *JOGO DO IMPOSTOR*\n$impostorgrupo entrar — participar (mín. 3)\n$impostorgrupo iniciar — distribui palavra/impostor no PV\n$impostorgrupo votar <nome> • $impostorgrupo apurar');

 }};
