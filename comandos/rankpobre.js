// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
function hash(s){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const ch=s.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);return Math.abs(h1^h2);}
module.exports={name:"rankpobre",aliases:[],description:"Rank dos mais pobres do grupo (zoeira do dia)",
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'💸 *RANK POBRE*\n━━━━━━━━━━━━━━━\nEsse rank só funciona em grupo! Chama lá no grupo pra ver o top 10 😄'); return; }
  let participantes=[];
  try{
    if(sock&&typeof sock.groupMetadata==='function'){
      const meta=await Promise.race([sock.groupMetadata(jid),new Promise(r=>setTimeout(()=>r(null),6000))]);
      if(meta&&Array.isArray(meta.participants)) participantes=meta.participants;
    }
  }catch(e){ /* sem metadata: cai pra reserva abaixo */ }
  const botDigitos=String((sock.user&&(sock.user.id||sock.user.lid))||'').replace(/[^0-9]/g,'').split(':')[0];
  const pessoas=[];
  for(const p of participantes){
    const bruto=typeof p==='string'?p:(p.phoneNumber||p.id||p.participantAlt||p.lid||'');
    const digitos=String(bruto).replace(/[^0-9]/g,'');
    if(!digitos||digitos===botDigitos) continue;
    const mencao=String(bruto).includes('@')?String(bruto):digitos+'@s.whatsapp.net';
    if(!pessoas.some(x=>x.digitos===digitos)) pessoas.push({digitos,mencao});
  }
  if(!pessoas.length){
    const eu=String(msg.key.participant||'').replace(/[^0-9]/g,'');
    if(eu) pessoas.push({digitos:eu,mencao:msg.key.participant});
  }
  const dia=new Date().toISOString().slice(0,10);
  const rank=pessoas.map(p=>({p,pct:45+(hash(dia+'|rankpobre|'+jid+'|'+p.digitos)%56)}))
    .sort((a,b)=>b.pct-a.pct).slice(0,10);
  const medalhas=['🥇','🥈','🥉'];
  const linhas=rank.map((r,i)=>(medalhas[i]||((i+1)+'º'))+' @'+r.p.digitos+' — *'+r.pct+'%*');
  const texto='💸 *RANK POBRE*\n━━━━━━━━━━━━━━━\nQuem tá mais duro na zoeira de hoje 😂\n\n'+linhas.join('\n')+'\n━━━━━━━━━━━━━━━\nÉ brincadeira! Amanhã a sorte vira 🍀';
  await sock.sendMessage(jid,{text:texto,mentions:rank.map(r=>r.p.mencao)},{quoted:msg});
 } };
