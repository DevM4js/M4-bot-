// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Latitude e longitude", "c": "Latitude mede norte-sul (Equador=0°); longitude mede leste-oeste (Greenwich=0°). Juntas, localizam qualquer ponto da Terra.", "q": "A linha do Equador tem latitude de quantos graus?", "r": "0", "exp": "Equador = 0°."}, {"t": "Hemisférios", "c": "Equador divide Norte/Sul; Greenwich divide Leste/Oeste. O Brasil fica quase todo no hemisfério Sul e Oeste.", "q": "O Brasil está no hemisfério norte ou sul (maioria)?", "r": "sul", "exp": "Maioria abaixo do Equador."}, {"t": "Trópicos", "c": "Trópico de Câncer (23,5°N) e de Capricórnio (23,5°S) marcam onde o Sol fica a pino nos solstícios. Capricórnio passa pelo Brasil (SP/PR/MS).", "q": "Qual trópico passa pelo Brasil: câncer ou capricórnio?", "r": "capricórnio", "exp": "23,5°S, passa por SP."}, {"t": "GPS", "c": "GPS usa satélites para triangular sua posição com latitude, longitude e altitude — precisão de poucos metros no celular.", "q": "Quantos satélites no mínimo para posição GPS? (3 ou 4)", "r": "4", "exp": "4: x, y, z e relógio."}, {"t": "Fusos horários", "c": "A Terra gira 360° em 24 h → cada 15° de longitude = 1 hora de diferença. Brasil tem 4 fusos oficiais.", "q": "15 graus de longitude equivalem a quantas horas?", "r": "1", "exp": "360÷24=15° por hora."}, {"t": "Coordenadas de Brasília", "c": "Brasília fica a ~15,8°S e 47,9°W. São Paulo: 23,5°S, 46,6°W — bem sobre o Trópico de Capricórnio.", "q": "Latitude de São Paulo é norte ou sul?", "r": "sul", "exp": "23,5°S."}];const ativo={};const ultimo={};
module.exports={name:'coordenadas',aliases:[],description:'Coordenadas Geográficas: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$coordenadas* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$coordenadas <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'🧭 *COORDENADAS GEOGRÁFICAS — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$coordenadas <resposta>*');
 }};
