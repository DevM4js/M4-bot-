// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="duetopalavras";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"duetopalavras",aliases:[],description:"Dueto: adivinhe duas palavras de 5 letras ao mesmo tempo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const PALAVRAS=['LIVRO','NOITE','VENTO','TERRA','FESTA','PRAIA','CARRO','PORTA','AMIGO','BANCO','CAMPO','FOLHA','PEDRA','NUVEM','SONHO','TEMPO','VERDE','PRATO','COPO'.padEnd(5,'S')];
  let e=estado(chat); const palpite=(args[0]||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const feedback=(alvo,p)=>p.split('').map((l,i)=>l===alvo[i]?'🟩':alvo.includes(l)?'🟨':'⬛').join('');
  if(!e||palpite==='NOVO'){ const duas=embaralha([...new Set(PALAVRAS)]).slice(0,2);
    e={alvos:duas,tentativas:0,achou:[false,false]}; salvar(chat,e);
    await responder(sock,chat,msg,'🟩🟨 *DUETO DE PALAVRAS*\nDuas palavras secretas de 5 letras ao mesmo tempo! 7 tentativas.\nChute: $duetopalavras PRAIA'); return; }
  if(palpite.length!==5){ await responder(sock,chat,msg,'Chute uma palavra de 5 letras: $duetopalavras PRAIA'); return; }
  e.tentativas++;
  const linhas=e.alvos.map((alvo,i)=>{ if(palpite===alvo)e.achou[i]=true;
    return 'Palavra '+(i+1)+': '+feedback(alvo,palpite)+(e.achou[i]?' ✅':''); });
  if(e.achou.every(Boolean)){ const t=e.tentativas; salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *'+nomeDe(msg)+' resolveu o dueto em '+t+' tentativa(s)!*\n'+linhas.join('\n')); return; }
  if(e.tentativas>=7){ const alvos=e.alvos.join(' e '); salvar(chat,null);
    await responder(sock,chat,msg,'😅 Acabaram as tentativas! As palavras eram *'+alvos+'*\n'+linhas.join('\n')); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'🔤 '+palpite+' (tentativa '+e.tentativas+'/7)\n'+linhas.join('\n'));

 }};
