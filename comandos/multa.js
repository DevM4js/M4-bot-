// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const num=s=>{ s=String(s==null?'':s).trim(); if(s.indexOf(',')>=0) s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); };
const fmt=(n,d)=>Number(n).toLocaleString('pt-BR',{minimumFractionDigits:d==null?2:d,maximumFractionDigits:d==null?2:d});
const brl=n=>'R$ '+fmt(n);

module.exports={name:"multa",aliases:["multas"],description:"Valores e pontos das multas de trânsito",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const tipo=(args[0]||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const tabela={'leve':['🟢 Leve',3,88.38,'farol apagado de dia, estacionar afastado da guia'],
 'media':['🟡 Média',4,130.16,'sem cinto do passageiro, parar sobre faixa de pedestre'],
 'grave':['🟠 Grave',5,195.23,'sem cinto do motorista, celular ao ouvido, farol alto ofuscando'],
 'gravissima':['🔴 Gravíssima',7,293.47,'avançar sinal vermelho, excesso de velocidade +50%, dirigir sem CNH']};
 if(tabela[tipo]){ const [nome,pts,valor,ex]=tabela[tipo];
  await responder(sock,jid,msg,`🚦 *MULTA ${nome.toUpperCase()}*\n━━━━━━━━━━━━━━━\n🎯 Pontos: *${pts}*\n💸 Valor: *${brl(valor)}*\n💸 Com desconto de 20% (pagar no prazo): *${brl(valor*0.8)}*\n📋 Exemplos: ${ex}\n\n⚠️ Algumas gravíssimas têm multiplicador (x2, x3, x5, x10) e suspensão direta — ex.: álcool ao volante é x10 (${brl(2934.70)}) + suspensão de 12 meses.`); return; }
 await responder(sock,jid,msg,`🚦 *TABELA DE MULTAS*\n━━━━━━━━━━━━━━━\n🟢 Leve — 3 pts — ${brl(88.38)}\n🟡 Média — 4 pts — ${brl(130.16)}\n🟠 Grave — 5 pts — ${brl(195.23)}\n🔴 Gravíssima — 7 pts — ${brl(293.47)}\n\n📌 Detalhe de cada uma:\n$multa leve | media | grave | gravissima\n\n💡 Pagando até o vencimento tem 20% de desconto. Pelo SNE (app CDT) o desconto pode chegar a 40% se abrir mão de recorrer.`);
 } };
