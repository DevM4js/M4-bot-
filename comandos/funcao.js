// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "O que é função", "c": "Função é uma máquina: entra x, sai y seguindo uma regra. f(x)=2x+1: entra 3, sai 7. Cada entrada tem UMA saída.", "q": "Se f(x)=3x, quanto é f(4)?", "r": "12", "exp": "3×4=12."}, {"t": "Função afim", "c": "f(x)=ax+b desenha uma reta. 'a' é a inclinação, 'b' onde cruza o eixo y. Ex.: táxi = bandeirada + preço por km.", "q": "f(x)=2x+5: quanto é f(0)?", "r": "5", "exp": "2·0+5=5 (o b)."}, {"t": "Função quadrática", "c": "f(x)=x² desenha uma parábola (curva em U). Se o coeficiente de x² é positivo, abre para cima.", "q": "f(x)=x²: quanto é f(5)?", "r": "25", "exp": "5²=25."}, {"t": "Raiz da função", "c": "Raiz é onde f(x)=0 (cruza o eixo x). Em f(x)=x−7, raiz é x=7.", "q": "Raiz de f(x)=x−9?", "r": "9", "exp": "x−9=0 → x=9."}, {"t": "Domínio", "c": "Domínio é o conjunto de entradas permitidas. Em f(x)=1/x, x não pode ser 0 (divisão por zero não existe).", "q": "Em f(x)=1/(x−2), x não pode ser?", "r": "2", "exp": "x−2=0 quando x=2."}, {"t": "Crescente ou decrescente", "c": "f(x)=ax+b: se a>0, cresce; se a<0, decresce. f(x)=−3x+2 desce conforme x aumenta.", "q": "f(x)=−5x+1 é crescente ou decrescente?", "r": "decrescente", "exp": "a=−5<0, decrescente."}];const ativo={};const ultimo={};
module.exports={name:'funcao',aliases:[],description:'Função Matemática: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$funcao* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$funcao <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'📈 *FUNÇÃO MATEMÁTICA — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$funcao <resposta>*');
 }};
