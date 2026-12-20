// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="paresemoji";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"paresemoji",aliases:[],description:"Jogo da memória de pares: vire duas cartas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const EMOJIS=['🍎','🐶','⚽','🌙','⭐','🍕','🚗','🎵'];
  let e=estado(chat); const argsUp=args.map(a=>a.toUpperCase());
  const mostrar=()=>{ const linhas=[]; for(let l=0;l<4;l++){ let linha='ABCD'[l]+' ';
      for(let c=0;c<4;c++){ const i=l*4+c; linha+=(e.achados.includes(i)||e.virada===i?e.cartas[i]:'🂠')+' '; } linhas.push(linha); }
    return '   1 2 3 4\n'+linhas.join('\n'); };
  const posicao=s=>{ const m=String(s||'').match(/^([A-D])([1-4])$/); return m?('ABCD'.indexOf(m[1])*4+parseInt(m[2])-1):-1; };
  if(!e||argsUp[0]==='NOVO'){ e={cartas:embaralha([...EMOJIS,...EMOJIS]),achados:[],virada:-1,pares:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🃏 *PARES DE EMOJI*\n'+mostrar()+'\nVire duas cartas: $paresemoji A1 B3'); return; }
  const p1=posicao(argsUp[0]), p2=posicao(argsUp[1]);
  if(p1<0||p2<0||p1===p2){ await responder(sock,chat,msg,'🃏 Vire duas posições diferentes: $paresemoji A1 B3\n'+mostrar()); return; }
  if(e.achados.includes(p1)||e.achados.includes(p2)){ await responder(sock,chat,msg,'Essas já foram achadas! Escolha outras.\n'+mostrar()); return; }
  e.virada=p1;
  if(e.cartas[p1]===e.cartas[p2]){ e.achados.push(p1,p2); e.pares++; e.virada=-1;
    if(e.pares>=8){ salvar(chat,null);
      await responder(sock,chat,msg,'🎉 *Todos os pares achados!*\n'+mostrar().replace(/🂠/g,'✅')); return; }
    salvar(chat,e);
    await responder(sock,chat,msg,'✅ *Par!* '+e.cartas[p1]+' ('+e.pares+'/8 pares)\n'+mostrar()); return; }
  const vista1=e.cartas[p1], vista2=e.cartas[p2]; e.virada=-1; salvar(chat,e);
  await responder(sock,chat,msg,'❌ '+argsUp[0]+' era '+vista1+' e '+argsUp[1]+' era '+vista2+'. Memoriza e tenta de novo!\n'+mostrar());

 }};
