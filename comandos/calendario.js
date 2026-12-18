// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'calendario',aliases:[],description:'Calendário do mês formatado',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const hoje=new Date();
  let mes=hoje.getMonth(), ano=hoje.getFullYear();
  if(args[0]) mes=Math.min(12,Math.max(1,parseInt(args[0])||1))-1;
  if(args[1]) ano=parseInt(args[1])||ano;
  const nomes=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
  const primeiro=new Date(ano,mes,1).getDay(); const dias=new Date(ano,mes+1,0).getDate();
  let txt='📅 *'+nomes[mes].toUpperCase()+' DE '+ano+'*\n━━━━━━━━━━━━━━━\nDo  Se  Te  Qu  Qu  Se  Sá\n';
  let linha=''; for(let i=0;i<primeiro;i++) linha+='    ';
  for(let d=1;d<=dias;d++){ const marca=(d===hoje.getDate()&&mes===hoje.getMonth()&&ano===hoje.getFullYear())?'*':' ';
   linha+=marca+String(d).padStart(2,' ')+marca+' ';
   if((primeiro+d)%7===0){ txt+=linha+'\n'; linha=''; } }
  if(linha) txt+=linha+'\n';
  txt+='━━━━━━━━━━━━━━━\n🗓️ '+dias+' dias no mês'+(mes===hoje.getMonth()&&ano===hoje.getFullYear()?' • hoje é dia *'+hoje.getDate()+'* (marcado com *)':'')+'\n\n💡 Outro mês: $calendario 12 2026';
  await responder(sock,jid,msg,txt); } };
