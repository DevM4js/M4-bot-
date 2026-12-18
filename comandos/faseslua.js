// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Ciclo lunar", "c": "A Lua leva ~29,5 dias para completar as fases: nova → crescente → cheia → minguante. É o 'mês' lunar.", "q": "O ciclo completo das fases dura cerca de quantos dias?", "r": "29", "exp": "~29,5 dias (aceito 29)."}, {"t": "Lua nova", "c": "Lua entre Terra e Sol: o lado iluminado está virado para longe. Quase invisível no céu noturno.", "q": "Na lua nova, vemos a Lua cheia ou quase nada?", "r": "quase nada", "exp": "Lado escuro para nós."}, {"t": "Lua cheia", "c": "Terra entre Sol e Lua: vemos o disco inteiro iluminado. Nasce ao pôr do sol e brilha a noite toda.", "q": "A lua cheia nasce mais ou menos em que horário: manhã ou pôr do sol?", "r": "pôr do sol", "exp": "Oposta ao Sol no céu."}, {"t": "Crescente e minguante", "c": "Crescente: parte iluminada aumentando (formato de C invertido no Sul... atenção ao hemisfério!). Minguante: diminuindo.", "q": "Depois da lua cheia vem a crescente ou a minguante?", "r": "minguante", "exp": "Cheia → minguante → nova."}, {"t": "Marés", "c": "A gravidade da Lua puxa os oceanos: maré alta ~2× por dia. Lua cheia/nova: marés mais fortes (sizígia).", "q": "Quem causa principalmente as marés: Lua ou Sol?", "r": "lua", "exp": "Lua, por estar perto."}, {"t": "Lado oculto", "c": "A Lua gira sincronizada: sempre mostra a mesma face para a Terra. O 'lado oculto' só foi fotografado em 1959.", "q": "Vemos sempre a mesma face da Lua: sim ou não?", "r": "sim", "exp": "Rotação sincronizada."}];const ativo={};const ultimo={};
module.exports={name:'faseslua',aliases:[],description:'Fases Da Lua: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$faseslua* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$faseslua <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'🌙 *FASES DA LUA — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$faseslua <resposta>*');
 }};
