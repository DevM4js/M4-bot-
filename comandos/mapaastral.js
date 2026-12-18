// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const SIGNOS=[['Áries','♈','Fogo','ousado, direto e cheio de energia'],['Touro','♉','Terra','firme, paciente e sensual'],['Gêmeos','♊','Ar','curioso, comunicativo e versátil'],['Câncer','♋','Água','sensível, protetor e intuitivo'],['Leão','♌','Fogo','carismático, generoso e expressivo'],['Virgem','♍','Terra','detalhista, prático e analítico'],['Libra','♎','Ar','diplomático, charmoso e justo'],['Escorpião','♏','Água','intenso, misterioso e determinado'],['Sagitário','♐','Fogo','aventureiro, otimista e sincero'],['Capricórnio','♑','Terra','ambicioso, disciplinado e realista'],['Aquário','♒','Ar','original, humanitário e independente'],['Peixes','♓','Água','sonhador, empático e criativo']];
const signoSolar=(dia,mes)=>{ const cortes=[19,18,20,19,20,20,22,22,21,22,21,21]; return dia<=cortes[mes-1]?(mes+8)%12:(mes+9)%12; };
const parseData=s=>{ const m=String(s||'').match(/^(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/); if(!m) return null; return {dia:+m[1],mes:+m[2],ano:m[3]?+m[3]:null}; };
const parseHora=s=>{ const m=String(s||'').match(/^(\d{1,2})[:h](\d{2})?$/); if(!m) return null; return (+m[1])%24+((+m[2]||0)/60); };
const ascendente=(dia,mes,hora)=>{ const sol=signoSolar(dia,mes); const avanco=Math.floor((((hora-6)+24)%24)/2); return (sol+avanco)%12; };

module.exports={name:'mapaastral',aliases:[],description:'Resumo do mapa astral: Sol, Lua e Ascendente',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const d=parseData(args[0]); const h=parseHora(args[1]);
  if(!d||!d.ano||h===null){ await responder(sock,jid,msg,'🌌 *MAPA ASTRAL*\n━━━━━━━━━━━━━━━\nResumo com Sol ☀️, Lua 🌙 e Ascendente 🌅.\n\n📌 Exemplo:\n$mapaastral 15/08/2000 07:30'); return; }
  const sol=SIGNOS[signoSolar(d.dia,d.mes)]; const asc=SIGNOS[ascendente(d.dia,d.mes,h)];
  const dias=(Date.UTC(d.ano,d.mes-1,d.dia,Math.floor(h))-Date.UTC(2000,0,1,12))/86400000;
  const lonLua=((218.316+13.176396*dias)%360+360)%360; const lua=SIGNOS[Math.floor(lonLua/30)];
  await responder(sock,jid,msg,'🌌 *MAPA ASTRAL — RESUMO*\n━━━━━━━━━━━━━━━\n☀️ *Sol em '+sol[0]+'* '+sol[1]+' ('+sol[2]+')\nSua essência: '+sol[3]+'.\n\n🌙 *Lua em '+lua[0]+'* '+lua[1]+' ('+lua[2]+')\nSuas emoções: '+lua[3]+'.\n\n🌅 *Ascendente em '+asc[0]+'* '+asc[1]+' ('+asc[2]+')\nComo te veem: '+asc[3]+'.\n\n⚠️ Resumo aproximado e divertido — o mapa completo pede local de nascimento.'); } };
