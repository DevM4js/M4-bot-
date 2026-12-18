// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "O que é fração", "c": "Fração é parte de um todo: em 3/4, o 4 (denominador) diz em quantas partes dividimos e o 3 (numerador) quantas pegamos. 🍕 3 fatias de uma pizza de 4.", "q": "Quanto é 1/2 de 20?", "r": "10", "exp": "Metade de 20 é 10."}, {"t": "Somando frações", "c": "Com mesmo denominador, soma só o numerador: 2/5+1/5=3/5. Denominadores diferentes? Ache o MMC primeiro: 1/2+1/3=3/6+2/6=5/6.", "q": "Quanto é 2/7 + 3/7? (responda tipo 5/7)", "r": "5/7", "exp": "2+3=5, mantém o 7."}, {"t": "Fração equivalente", "c": "Multiplicar cima e baixo pelo mesmo número não muda o valor: 1/2 = 2/4 = 4/8 = 50/100.", "q": "1/3 equivale a quantos sextos? (tipo 2/6)", "r": "2/6", "exp": "1×2/3×2=2/6."}, {"t": "Fração vira decimal", "c": "Divida numerador pelo denominador: 3/4 = 3÷4 = 0,75 = 75%.", "q": "Quanto é 1/4 em decimal?", "r": "0,25", "exp": "1÷4=0,25."}, {"t": "Comparando frações", "c": "Mesmo numerador: denominador menor = fração maior. 1/3 > 1/5 (dividir pizza em 3 dá fatia maior que em 5).", "q": "Qual é maior: 1/2 ou 1/4?", "r": "1/2", "exp": "Metade é maior que um quarto."}, {"t": "Simplificando", "c": "Divida cima e baixo pelo mesmo número: 6/8 ÷2 = 3/4. Quando não dá mais, está irredutível.", "q": "Simplifique 4/8 (tipo 1/2)", "r": "1/2", "exp": "4÷4=1 e 8÷4=2."}];const ativo={};const ultimo={};
module.exports={name:'fracao',aliases:[],description:'Frações: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$fracao* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$fracao <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'🍕 *FRAÇÕES — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$fracao <resposta>*');
 }};
