// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Calculando troco", "c": "Troco = valor pago − preço. Pagou R$ 50 num item de R$ 37: troco de R$ 13. Confira sempre!", "q": "Pagou 100, compra de 64: troco?", "r": "36", "exp": "100−64=36."}, {"t": "Desconto", "c": "10% de desconto = pagar 90%. Item de R$ 80 com 10% off: 80−8=R$ 72.", "q": "Item de 200 com 10% de desconto: paga quanto?", "r": "180", "exp": "200−20=180."}, {"t": "Juros simples", "c": "Juros = capital × taxa × tempo. R$ 1.000 a 2% ao mês por 3 meses: 1000×0,02×3=R$ 60 de juros.", "q": "500 a 10% por 1 mês: juros de quanto?", "r": "50", "exp": "500×0,10=50."}, {"t": "Comparando preços", "c": "Compare preço por unidade: 500 g por R$ 10 (R$ 20/kg) vs 1 kg por R$ 18 → o de 1 kg compensa.", "q": "2 kg por 30 reais: preço do quilo?", "r": "15", "exp": "30÷2=15."}, {"t": "Parcelas", "c": "12× de R$ 50 = R$ 600 no total. Sempre some as parcelas: às vezes o 'sem juros' já embute o preço.", "q": "6 parcelas de 40: total?", "r": "240", "exp": "6×40=240."}, {"t": "Orçamento 50-30-20", "c": "Regra popular: 50% necessidades, 30% desejos, 20% poupança/investimento. De R$ 2.000: R$ 400 guardados.", "q": "20% de 3000 reais é quanto?", "r": "600", "exp": "3000×0,20=600."}];const ativo={};const ultimo={};
module.exports={name:'dinheiro',aliases:[],description:'Dinheiro E Troco: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$dinheiro* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$dinheiro <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'💰 *DINHEIRO E TROCO — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$dinheiro <resposta>*');
 }};
