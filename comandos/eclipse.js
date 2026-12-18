// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Eclipse solar", "c": "A Lua passa entre Sol e Terra e bloqueia a luz. Totalidade dura minutos e só numa faixa estreita do planeta.", "q": "No eclipse solar, quem bloqueia o Sol: Lua ou Terra?", "r": "lua", "exp": "Lua na frente do Sol."}, {"t": "Eclipse lunar", "c": "A Terra fica entre Sol e Lua; a Lua entra na sombra da Terra e fica avermelhada ('lua de sangue').", "q": "No eclipse lunar, a Lua fica de que cor?", "r": "vermelha", "exp": "Luz filtrada pela atmosfera."}, {"t": "Segurança", "c": "NUNCA olhe eclipse solar direto sem proteção própria (óculos de eclipse/filtro). Óculos de sol comum NÃO protege.", "q": "Pode olhar eclipse solar com óculos de sol comum: sim ou não?", "r": "não", "exp": "Precisa filtro específico."}, {"t": "Por que não todo mês", "c": "A órbita da Lua é inclinada ~5°: na maioria dos meses ela passa acima/abaixo da linha Sol-Terra.", "q": "Eclipse acontece todo mês: sim ou não?", "r": "não", "exp": "Inclinação de 5°."}, {"t": "Anular", "c": "Quando a Lua está longe, parece menor que o Sol e sobra um 'anel de fogo' ao redor: eclipse anular.", "q": "Eclipse com anel de fogo se chama anular ou total?", "r": "anular", "exp": "Anel visível = anular."}, {"t": "Frequência", "c": "Eclipses solares totais acontecem em algum lugar da Terra a cada ~18 meses; no mesmo lugar, só a cada ~375 anos.", "q": "Eclipse total no mesmo lugar é raro ou comum?", "r": "raro", "exp": "~375 anos de espera."}];const ativo={};const ultimo={};
module.exports={name:'eclipse',aliases:[],description:'Eclipses: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$eclipse* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$eclipse <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'🌑 *ECLIPSES — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$eclipse <resposta>*');
 }};
