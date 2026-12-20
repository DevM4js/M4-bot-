// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="palpitesplacar";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"palpitesplacar",aliases:[],description:"Bolão de placar: palpite o resultado do jogo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const jogo=args.slice(1).join(' ').trim();
    if(!jogo){await responder(sock,chat,msg,'Use: $palpitesplacar criar Brasil x Argentina');return;}
    e={jogo,palpites:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'⚽ *BOLÃO DE PLACAR: '+jogo+'*\nPalpite: $palpitesplacar palpite 2x1'); return; }
  if(!e){ await responder(sock,chat,msg,'⚽ Crie: $palpitesplacar criar Time A x Time B'); return; }
  const placar=s=>{ const m=String(s||'').match(/^(\d+)\s*x\s*(\d+)$/i); return m?[parseInt(m[1]),parseInt(m[2])]:null; };
  if(arg==='palpite'){ const p=placar(args[1]);
    if(!p){await responder(sock,chat,msg,'Palpite no formato: $palpitesplacar palpite 2x1');return;}
    e.palpites[quem(msg)]={nome:nomeDe(msg),placar:p}; salvar(chat,e);
    await responder(sock,chat,msg,'⚽ Palpite de *'+nomeDe(msg)+'*: '+p[0]+'x'+p[1]); return; }
  if(arg==='resultado'){ const r=placar(args[1]);
    if(!r){await responder(sock,chat,msg,'Resultado no formato: $palpitesplacar resultado 2x1');return;}
    const linhas=Object.values(e.palpites).map(p=>{ let pts=0;
      if(p.placar[0]===r[0]&&p.placar[1]===r[1])pts=10;
      else if(Math.sign(p.placar[0]-p.placar[1])===Math.sign(r[0]-r[1]))pts=3;
      return {nome:p.nome,placar:p.placar,pts}; }).sort((a,b)=>b.pts-a.pts);
    const jogo=e.jogo; salvar(chat,null);
    await responder(sock,chat,msg,'⚽ *'+jogo+'* terminou '+r[0]+'x'+r[1]+'\n'+(linhas.map(l=>'• '+l.nome+' ('+l.placar[0]+'x'+l.placar[1]+'): '+l.pts+' pts').join('\n')||'Ninguém palpitou!')); return; }
  await responder(sock,chat,msg,'⚽ *'+e.jogo+'* — '+Object.keys(e.palpites).length+' palpite(s)\n$palpitesplacar palpite 2x1 • $palpitesplacar resultado 2x1');

 }};
