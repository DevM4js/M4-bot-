// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="mafiagrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"mafiagrupo",aliases:[],description:"Máfia/Lobisomem simplificado com papéis no PV e votação",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{jogadores:[],fase:'cadastro'}; const arg=norm(args[0]||'');
  if(arg==='entrar'){ if(e.fase!=='cadastro'){await responder(sock,chat,msg,'Partida já começou!');return;}
    if(e.jogadores.some(j=>j.id===quem(msg))){await responder(sock,chat,msg,'Você já entrou!');return;}
    e.jogadores.push({id:quem(msg),nome:nomeDe(msg),vivo:true,papel:''}); salvar(chat,e);
    await responder(sock,chat,msg,'🐺 *'+nomeDe(msg)+'* entrou na Máfia! ('+e.jogadores.length+' jogadores, mínimo 4)'); return; }
  if(arg==='iniciar'){ if(e.jogadores.length<4){await responder(sock,chat,msg,'Precisa de pelo menos 4 jogadores!');return;}
    const embaralhados=embaralha(e.jogadores);
    embaralhados[0].papel='MÁFIA 🐺'; if(embaralhados[1])embaralhados[1].papel='MÉDICO 💉';
    embaralhados.slice(2).forEach(j=>j.papel='CIDADÃO 🏠');
    e.jogadores=embaralhados; e.fase='jogo'; e.votos={}; salvar(chat,e);
    for(const j of e.jogadores){ try{ await sock.sendMessage(j.id,{text:'🐺 *MÁFIA*\nSeu papel secreto: *'+j.papel+'*\nNão conta pra ninguém!'}); }catch(err){} }
    await responder(sock,chat,msg,'🐺 *A Máfia começou!* Papéis mandados no PV (1 máfia, 1 médico, resto cidadãos).\nDebatam e votem pra eliminar: $mafiagrupo votar <nome>\n$mafiagrupo apurar elimina o mais votado e revela o papel!'); return; }
  if(arg==='votar'){ if(e.fase!=='jogo'){await responder(sock,chat,msg,'Nenhuma partida rolando.');return;}
    const alvo=args.slice(1).join(' ').trim();
    const achado=e.jogadores.find(j=>j.vivo&&norm(j.nome)===norm(alvo));
    if(!achado){await responder(sock,chat,msg,'Vivos: '+e.jogadores.filter(j=>j.vivo).map(j=>j.nome).join(', '));return;}
    e.votos[quem(msg)]=achado.id; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' registrado!'); return; }
  if(arg==='apurar'){ if(e.fase!=='jogo'){await responder(sock,chat,msg,'Nenhuma partida rolando.');return;}
    const cont={}; Object.values(e.votos).forEach(v=>cont[v]=(cont[v]||0)+1);
    const mais=Object.entries(cont).sort((a,b)=>b[1]-a[1])[0];
    if(!mais){await responder(sock,chat,msg,'Ninguém votou ainda!');return;}
    const eliminado=e.jogadores.find(j=>j.id===mais[0]); eliminado.vivo=false; e.votos={};
    const vivos=e.jogadores.filter(j=>j.vivo);
    const mafiaViva=vivos.some(j=>j.papel.startsWith('MÁFIA'));
    if(!mafiaViva){ salvar(chat,null);
      await responder(sock,chat,msg,'🚪 *'+eliminado.nome+'* eliminado — era *'+eliminado.papel+'*\n🎉 *A cidade venceu! A máfia caiu!*'); return; }
    if(vivos.length<=2){ salvar(chat,null);
      await responder(sock,chat,msg,'🚪 *'+eliminado.nome+'* eliminado — era *'+eliminado.papel+'*\n🐺 *A máfia venceu!* Sobraram poucos cidadãos.'); return; }
    salvar(chat,e);
    await responder(sock,chat,msg,'🚪 *'+eliminado.nome+'* eliminado — era *'+eliminado.papel+'*\nVivos: '+vivos.map(j=>j.nome).join(', ')+'\nContinuem votando!'); return; }
  if(arg==='limpar'){ salvar(chat,null); await responder(sock,chat,msg,'🐺 Máfia apagada.'); return; }
  await responder(sock,chat,msg,'🐺 *MÁFIA DO GRUPO*\n$mafiagrupo entrar (mín. 4) • $mafiagrupo iniciar\n$mafiagrupo votar <nome> • $mafiagrupo apurar');

 }};
