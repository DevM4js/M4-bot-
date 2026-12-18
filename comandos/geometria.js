// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Área do retângulo", "c": "Área = base × altura. Um terreno de 10 m × 6 m tem 60 m². Quadrado: lado² (lado 5 → 25).", "q": "Área de retângulo 8 × 5?", "r": "40", "exp": "8×5=40."}, {"t": "Perímetro", "c": "Perímetro é a soma de todos os lados (a 'cerca'). Quadrado de lado 7: 7×4=28.", "q": "Perímetro de quadrado de lado 9?", "r": "36", "exp": "9×4=36."}, {"t": "Triângulo", "c": "Área do triângulo = (base × altura) ÷ 2. E a soma dos ângulos internos é sempre 180°.", "q": "Área de triângulo base 10, altura 6?", "r": "30", "exp": "10×6÷2=30."}, {"t": "Círculo", "c": "Área = π × r² (π≈3,14). Circunferência = 2 × π × r. Raio é metade do diâmetro.", "q": "Qual o raio de um círculo de diâmetro 14?", "r": "7", "exp": "14÷2=7."}, {"t": "Pitágoras", "c": "Num triângulo retângulo: hipotenusa² = cateto² + cateto². Clássico: 3-4-5 (9+16=25).", "q": "Catetos 6 e 8: hipotenusa?", "r": "10", "exp": "36+64=100, √100=10."}, {"t": "Ângulos", "c": "Reto=90°, agudo<90°, obtuso>90°, raso=180°, volta completa=360°.", "q": "Um ângulo de 45° é agudo ou obtuso?", "r": "agudo", "exp": "Menor que 90° é agudo."}];const ativo={};const ultimo={};
module.exports={name:'geometria',aliases:[],description:'Geometria: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$geometria* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$geometria <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'📐 *GEOMETRIA — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$geometria <resposta>*');
 }};
