// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const parse=s=>{ const m=String(s||'').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if(!m) return null; const d=new Date(+m[3],+m[2]-1,+m[1]); return isNaN(d)?null:d; };
const FERIADOS=['01/01','21/04','01/05','07/09','12/10','02/11','15/11','20/11','25/12'];
module.exports={name:'diasuteis',aliases:[],description:'Conta dias úteis entre duas datas',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  let a=parse(args[0]), b=parse(args[1]);
  if(!a){ await responder(sock,jid,msg,'🗓️ *DIAS ÚTEIS*\n━━━━━━━━━━━━━━━\nConta os dias úteis entre duas datas (sem sábados, domingos e feriados nacionais fixos).\n\n📌 Exemplo:\n$dia'+'suteis 01/12/2026 31/12/2026\n\n💡 Só uma data? Conto de hoje até ela:\n$dia'+'suteis 25/12/2026'); return; }
  if(!b){ b=a; a=new Date(); a.setHours(0,0,0,0); }
  if(b<a){ const t=a; a=b; b=t; }
  let uteis=0,fds=0,fer=0,total=0; const cur=new Date(a);
  while(cur<=b&&total<36500){ total++; const dia=cur.getDay();
   const chave=String(cur.getDate()).padStart(2,'0')+'/'+String(cur.getMonth()+1).padStart(2,'0');
   if(dia===0||dia===6) fds++; else if(FERIADOS.includes(chave)) fer++; else uteis++;
   cur.setDate(cur.getDate()+1); }
  const f=d=>d.toLocaleDateString('pt-BR');
  await responder(sock,jid,msg,'🗓️ *DIAS ÚTEIS*\n━━━━━━━━━━━━━━━\n📍 De *'+f(a)+'* até *'+f(b)+'*\n\n✅ Dias úteis: *'+uteis+'*\n📆 Total de dias: '+total+'\n🏖️ Fins de semana: '+fds+'\n🎉 Feriados nacionais fixos: '+fer+'\n\n⚠️ Feriados móveis (Carnaval, Páscoa, Corpus Christi) não entram na conta.'); } };
