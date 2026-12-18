// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SIGNOS=[['Áries','♈','Fogo','ousado, direto e cheio de energia'],['Touro','♉','Terra','firme, paciente e sensual'],['Gêmeos','♊','Ar','curioso, comunicativo e versátil'],['Câncer','♋','Água','sensível, protetor e intuitivo'],['Leão','♌','Fogo','carismático, generoso e expressivo'],['Virgem','♍','Terra','detalhista, prático e analítico'],['Libra','♎','Ar','diplomático, charmoso e justo'],['Escorpião','♏','Água','intenso, misterioso e determinado'],['Sagitário','♐','Fogo','aventureiro, otimista e sincero'],['Capricórnio','♑','Terra','ambicioso, disciplinado e realista'],['Aquário','♒','Ar','original, humanitário e independente'],['Peixes','♓','Água','sonhador, empático e criativo']];
const signoSolar=(dia,mes)=>{ const cortes=[19,18,20,19,20,20,22,22,21,22,21,21]; return dia<=cortes[mes-1]?(mes+8)%12:(mes+9)%12; };
const parseData=s=>{ const m=String(s||'').match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/); if(!m) return null; return {dia:+m[1],mes:+m[2],ano:m[3]?+m[3]:null}; };
const parseHora=s=>{ const m=String(s||'').match(/^(\d{1,2})[:h](\d{2})?$/); if(!m) return null; return (+m[1])%24+((+m[2]||0)/60); };
const ascendente=(dia,mes,hora)=>{ const sol=signoSolar(dia,mes); const avanco=Math.floor((((hora-6)+24)%24)/2); return (sol+avanco)%12; };

module.exports={name:'ascendente',aliases:[],description:'Descobre o signo ascendente (aproximado)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const d=parseData(args[0]); const h=parseHora(args[1]);
  if(!d||h===null){ await responder(sock,jid,msg,'🌅 *ASCENDENTE*\n━━━━━━━━━━━━━━━\nO ascendente é a sua "máscara social": como o mundo te vê à primeira vista.\n\n📌 Exemplo:\n$ascendente 15/08 07:30\n(data de nascimento + hora)'); return; }
  const sol=SIGNOS[signoSolar(d.dia,d.mes)]; const asc=SIGNOS[ascendente(d.dia,d.mes,h)];
  await responder(sock,jid,msg,'🌅 *SEU ASCENDENTE*\n━━━━━━━━━━━━━━━\n'+asc[1]+' Ascendente em *'+asc[0]+'* (elemento '+asc[2]+')\n✨ Você passa a imagem de alguém *'+asc[3]+'*.\n\n'+sol[1]+' Signo solar: *'+sol[0]+'*\n\n⚠️ Cálculo aproximado (o ascendente muda a cada ~2h). Para o mapa exato, é preciso local de nascimento e efemérides.'); } };
