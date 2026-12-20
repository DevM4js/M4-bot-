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

module.exports = { name: 'jwtdecode', aliases: [], description: 'Decodifica header e payload de um JWT (sem verificar assinatura)',
 async run(sock, msg, args) { const jid = msg.key.remoteJid;
  const R = t => responder(sock, jid, msg, t);
const token=(args[0]||'').trim();
const partes=token.split('.');
if(partes.length!==3){ await R('🔐 *DECODIFICAR JWT*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$jwtdecode eyJhbGciOi... (cole o token inteiro)\n\n⚠️ Só leio o conteúdo; não verifico a assinatura. Nunca cole token de produção em lugar público!'); return; }
try{
 const dec=s=>JSON.parse(Buffer.from(s.replace(/-/g,'+').replace(/_/g,'/'),'base64').toString('utf8'));
 const header=dec(partes[0]), payload=dec(partes[1]);
 let extra='';
 if(payload.exp) extra='\n• Expira em: '+new Date(payload.exp*1000).toLocaleString('pt-BR')+(payload.exp*1000<Date.now()?' (EXPIRADO ⚠️)':' ✅');
 if(payload.iat) extra+='\n• Emitido em: '+new Date(payload.iat*1000).toLocaleString('pt-BR');
 await R('🔐 *JWT DECODIFICADO*\n━━━━━━━━━━━━━━━\nHeader: '+JSON.stringify(header)+'\n\nPayload:\n'+JSON.stringify(payload,null,2)+extra);
}catch(e){ await R('🔐 Token inválido: não consegui decodificar. Confira se colou inteiro.'); }
 } };
