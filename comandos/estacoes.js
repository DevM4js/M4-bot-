// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Por que existem estações", "c": "É a inclinação do eixo da Terra (23,5°), não a distância do Sol! Quando o Sul inclina para o Sol, é verão no Brasil e inverno no Norte.", "q": "As estações existem por causa da inclinação ou da distância?", "r": "inclinação", "exp": "Eixo inclinado 23,5°."}, {"t": "Verão no Brasil", "c": "Começa ~21 de dezembro (solstício): dias mais longos, Sol mais alto. No Norte, é inverno ao mesmo tempo.", "q": "O verão brasileiro começa em qual mês?", "r": "dezembro", "exp": "Solstício de dezembro."}, {"t": "Inverno", "c": "Começa ~21 de junho no Brasil: noites mais longas. No Sul do país pode gear e até nevar na serra.", "q": "O inverno no Brasil começa em qual mês?", "r": "junho", "exp": "Solstício de junho."}, {"t": "Primavera e outono", "c": "Equinócios (~20 de março e ~22 de setembro): dia e noite com duração quase igual em todo o planeta.", "q": "No equinócio, dia e noite têm duração igual ou diferente?", "r": "igual", "exp": "Equi = igual, nox = noite."}, {"t": "Perto do Equador", "c": "Regiões equatoriais (Amazônia) quase não têm estações térmicas: é quente o ano todo, muda mais a chuva (seca/chuvosa).", "q": "Na Amazônia, o que muda mais: temperatura ou chuva?", "r": "chuva", "exp": "Estação seca e chuvosa."}, {"t": "Solstício", "c": "Solstício é o dia mais longo (verão) ou mais curto (inverno) do ano. Depois dele, os dias começam a mudar de duração.", "q": "O dia mais longo do ano se chama solstício ou equinócio?", "r": "solstício", "exp": "Solstício de verão."}];const ativo={};const ultimo={};
module.exports={name:'estacoes',aliases:[],description:'Estações Do Ano: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$estacoes* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$estacoes <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'🍂 *ESTAÇÕES DO ANO — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$estacoes <resposta>*');
 }};
