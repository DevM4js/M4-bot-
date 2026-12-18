// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Comprimento", "c": "1 km = 1.000 m; 1 m = 100 cm; 1 cm = 10 mm. Uma régua escolar tem 30 cm = 0,3 m.", "q": "Quantos metros tem 2,5 km?", "r": "2500", "exp": "2,5×1000=2500 m."}, {"t": "Massa", "c": "1 tonelada = 1.000 kg; 1 kg = 1.000 g. Um saco de arroz de 5 kg = 5.000 g.", "q": "Quantos gramas tem 3 kg?", "r": "3000", "exp": "3×1000=3000 g."}, {"t": "Tempo", "c": "1 hora = 60 min = 3.600 s. 1 dia = 24 h. Um filme de 2h30 = 150 minutos.", "q": "Quantos minutos tem 2 horas e meia?", "r": "150", "exp": "2×60+30=150."}, {"t": "Volume", "c": "1 litro = 1.000 ml. 1 m³ = 1.000 litros. Uma garrafa PET comum: 2 litros.", "q": "Quantos ml tem 1,5 litro?", "r": "1500", "exp": "1,5×1000=1500 ml."}, {"t": "Temperatura", "c": "Água congela a 0 °C e ferve a 100 °C (ao nível do mar). Corpo humano: ~36,5 °C.", "q": "Água ferve a quantos graus Celsius?", "r": "100", "exp": "100 °C ao nível do mar."}, {"t": "Área", "c": "1 hectare = 10.000 m² (um campo de futebol tem ~0,7 ha). 1 km² = 100 hectares.", "q": "Quantos m² tem 1 hectare?", "r": "10000", "exp": "10.000 m²."}];const ativo={};const ultimo={};
module.exports={name:'medida',aliases:[],description:'Medidas E Unidades: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$medida* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$medida <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'📏 *MEDIDAS E UNIDADES — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$medida <resposta>*');
 }};
