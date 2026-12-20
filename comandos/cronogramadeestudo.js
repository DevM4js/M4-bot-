// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'cronogramadeestudo',aliases:[],description:'Monta cronograma de estudos com suas matérias',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📅 *CRONOGRAMA DE ESTUDO*\n📌 Ex.: $cronogramadeestudo matematica, portugues, historia\nEu distribuo pelas semanas em sessões de 50 min (Pomodoro).');
const materias=t.split(',').map(s=>s.trim()).filter(Boolean).slice(0,8);
if(!materias.length) return responder(sock,jid,msg,'Separa as matérias com vírgula.');
const dias=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const linhas=dias.map((dia,i)=>{ const a=materias[i%materias.length]; const b=materias[(i+1)%materias.length]; return '• '+dia+': '+a+(materias.length>1?' + '+b:'')+' (2× 50 min)'; });
return responder(sock,jid,msg,'📅 *CRONOGRAMA DA SEMANA*\n\n'+linhas.join('\n')+'\n• Domingo: revisão leve / descanso\n\n💡 50 min de foco + 10 min de pausa. Revisa o conteúdo em 1, 3 e 7 dias ($revisaoespacada).');
 } };
