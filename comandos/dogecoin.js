// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});

const axios=require('axios');
module.exports={name:'dogecoin',aliases:[],description:'Cotação de Dogecoin em tempo real',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const qtd=num(args[0]);
  let brl=null,extra='';
  
  try{ const r=await axios.get('https://economia.awesomeapi.com.br/last/DOGE-BRL',{timeout:8000});
   const d=r.data['DOGEBRL']; brl=parseFloat(d.bid);
   extra='\n📊 Variação: '+(parseFloat(d.pctChange)>=0?'🟢 +':'🔴 ')+fmt(parseFloat(d.pctChange))+'%';
  }catch(e){}
  if(!brl){ try{ const r2=await axios.get('https://api.coingecko.com/api/v3/simple/price?ids=dogecoin&vs_currencies=brl,usd&include_24hr_change=true',{timeout:8000});
   const d2=r2.data['dogecoin']; brl=d2.brl;
   extra='\n🇺🇸 Em dólar: US$ '+fmt(d2.usd,4)+'\n📊 24h: '+(d2.brl_24h_change>=0?'🟢 +':'🔴 ')+fmt(d2.brl_24h_change)+'%';
  }catch(e2){} }
  if(!brl){ await responder(sock,jid,msg,'😅 Não consegui buscar a cotação agora. Tenta de novo em instantes!'); return; }
  let conv='';
  if(!isNaN(qtd)&&qtd>0) conv='\n\n💱 '+fmt(qtd,4)+' '+simbolo+' = *R$ '+fmt(qtd*brl)+'*\n💱 R$ '+fmt(qtd)+' = *'+fmt(qtd/brl,6)+' '+simbolo+'*';
  await responder(sock,jid,msg,'🐶 *DOGECOIN (DOGE)*\n━━━━━━━━━━━━━━━\n💰 1 DOGE = *R$ '+fmt(brl,brl<1?4:2)+'*'+extra+conv+'\n\n💡 Converter: $dogecoin 100'); } };
