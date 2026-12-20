// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="rankpontual";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"rankpontual",aliases:[],description:"Rank de pontualidade do dia",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const hoje=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo'}).format(new Date());
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0);};
  let pessoas=[];
  const digitados=args.join(' ').split(',').map(s=>s.trim()).filter(Boolean);
  if(digitados.length>=2){ pessoas=digitados.map(n=>({texto:n,mentions:[]})); }
  else if(chat.endsWith('@g.us')){
    try{ const { metadata }=require('../utils/grupo'); const meta=await metadata(sock,chat);
      const parts=((meta&&meta.participants)||[]).slice(0,60);
      const { normalizarJid, digitosDe }=require('../utils/identidade');
      for(const p of parts){ const tel=[p.phoneNumber,p.id,p.participantAlt].map(normalizarJid).find(x=>x&&x.endsWith('@s.whatsapp.net'));
        const jid=tel||normalizarJid(p.id); if(jid) pessoas.push({texto:'@'+digitosDe(jid),mentions:[jid]}); }
    }catch(e){}
  }
  if(pessoas.length<2){ await responder(sock,chat,msg,'⏰ *$'+CHAVE+'*\nUse num grupo (eu pego os membros) ou passe nomes: $'+CHAVE+' Ana, Bruno, Carla'); return; }
  const pontuados=pessoas.map(p=>({p,v:hash(hoje+'|'+chat+'|'+CHAVE+'|'+p.texto)%101}))
    .sort((a,b)=>b.v-a.v).slice(0,10);
  const medalhas=['🥇','🥈','🥉'];
  const linhas=pontuados.map((x,i)=>(medalhas[i]||((i+1)+'º'))+' '+x.p.texto+' — '+x.v+'%');
  const mentions=pontuados.flatMap(x=>x.p.mentions);
  await sock.sendMessage(chat,{text:'⏰ *RANK PONTUAL* (de hoje)\n━━━━━━━━━━━━━\n'+linhas.join('\n')+'\n\nQuem chega antes de todo mundo (ou jura que chega).\nAmanhã o rank muda! 😂',...(mentions.length?{mentions}:{})},{quoted:msg});

 }};
