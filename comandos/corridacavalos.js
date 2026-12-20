// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="corridacavalos";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"corridacavalos",aliases:[],description:"Corrida de cavalos do grupo, rodada a rodada",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  const pista=c=>('🏇'+'·'.repeat(Math.min(10,c.pos))+'🏁');
  if(arg==='novo'||!e){ e={cavalos:[1,2,3,4,5,6].map(n=>({n,pos:0,dono:''})),apostas:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🏇 *CORRIDA DE CAVALOS*\nEscolha seu cavalo (1 a 6): $corridacavalos apostar 3\nDepois: $corridacavalos rodada avança a corrida até alguém cruzar a linha!'); return; }
  if(arg==='apostar'){ const n=parseInt(args[1]); if(!(n>=1&&n<=6)){await responder(sock,chat,msg,'Escolha um cavalo de 1 a 6');return;}
    e.apostas[quem(msg)]={cavalo:n,nome:nomeDe(msg)}; salvar(chat,e);
    await responder(sock,chat,msg,'🏇 '+nomeDe(msg)+' apostou no cavalo *'+n+'*! (só torcida, sem dinheiro)'); return; }
  if(arg==='rodada'){ e.cavalos.forEach(c=>c.pos+=Math.floor(Math.random()*3));
    const vencedor=e.cavalos.find(c=>c.pos>=10);
    const linhas=e.cavalos.map(c=>c.n+' '+pista(c)).join('\n');
    if(vencedor){ const ganhadores=Object.values(e.apostas).filter(a=>a.cavalo===vencedor.n).map(a=>a.nome);
      salvar(chat,null);
      await responder(sock,chat,msg,'🏇 *CORRIDA*\n'+linhas+'\n🏆 *Cavalo '+vencedor.n+' venceu!*'+(ganhadores.length?' Torcida certa: '+ganhadores.join(', '):' Ninguém apostou nele!')); return; }
    salvar(chat,e);
    await responder(sock,chat,msg,'🏇 *CORRIDA*\n'+linhas+'\n$corridacavalos rodada pra continuar!'); return; }
  await responder(sock,chat,msg,'🏇 $corridacavalos apostar <1-6> • $corridacavalos rodada • $corridacavalos novo');

 }};
