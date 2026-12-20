// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

const num=s=>{ if(s==null) return NaN; s=String(s).trim().replace(/r\$/i,'').replace(/%$/,'').trim();
 if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s=s.replace(/\./g,'').replace(',','.');
 else if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.');
 return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const dataBR=s=>{ if(!s) return null; s=String(s).trim(); let m=s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
 let d,mo,y; if(m){d=+m[1];mo=+m[2];y=+m[3];} else { m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if(!m) return null; y=+m[1];mo=+m[2];d=+m[3]; }
 const dt=new Date(y,mo-1,d); return (dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d)?dt:null; };
const fmtData=dt=>String(dt.getDate()).padStart(2,'0')+'/'+String(dt.getMonth()+1).padStart(2,'0')+'/'+dt.getFullYear();
const horaMin=s=>{ const m=String(s||'').match(/^(\d{1,2})[:h](\d{2})?$/i); if(!m) return NaN; const h=+m[1],mi=+(m[2]||0); return (h<24&&mi<60)?h*60+mi:NaN; };
const fmtHora=min=>{ min=((Math.round(min)%1440)+1440)%1440; return String(Math.floor(min/60)).padStart(2,'0')+':'+String(min%60).padStart(2,'0'); };

module.exports = { name: 'subnet', aliases: [], description: 'Rede IP: máscara, hosts e faixa pelo CIDR',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const m=String(args[0]||'').match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
if(!m){ await R('🌐 *SUB-REDE (CIDR)*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$subnet 192.168.1.0/24'); return; }
const ip=[+m[1],+m[2],+m[3],+m[4]], cidr=+m[5];
if(ip.some(o=>o>255)||cidr>32){ await R('🌐 IP ou CIDR inválido. Ex.: $subnet 192.168.1.0/24'); return; }
const ipNum=((ip[0]<<24)>>>0)+(ip[1]<<16)+(ip[2]<<8)+ip[3];
const mascara=cidr===0?0:(0xFFFFFFFF<<(32-cidr))>>>0;
const rede=(ipNum&mascara)>>>0, broadcast=(rede|(~mascara>>>0))>>>0;
const fmtIp=n=>[24,16,8,0].map(s=>(n>>>s)&255).join('.');
const hosts=cidr>=31?0:Math.pow(2,32-cidr)-2;
await R('🌐 *'+args[0]+'*\n━━━━━━━━━━━━━━━\n• Máscara: *'+fmtIp(mascara)+'*\n• Rede: '+fmtIp(rede)+'\n• Broadcast: '+fmtIp(broadcast)+'\n• Hosts utilizáveis: *'+fmt(hosts,0)+'*'+(hosts>0?'\n• Faixa: '+fmtIp(rede+1)+' até '+fmtIp(broadcast-1):''));
 } };
