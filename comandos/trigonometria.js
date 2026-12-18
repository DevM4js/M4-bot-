// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "Seno, cosseno, tangente", "c": "Num triângulo retângulo: sen=oposto/hipotenusa, cos=adjacente/hipotenusa, tan=oposto/adjacente. Macete: SOH-CAH-TOA.", "q": "sen de 30° vale quanto? (tipo 0,5)", "r": "0,5", "exp": "sen30°=1/2=0,5."}, {"t": "Ângulos notáveis", "c": "30°: sen 1/2, cos √3/2. 45°: sen=cos=√2/2. 60°: sen √3/2, cos 1/2. Tabela que cai em toda prova!", "q": "cos de 60° vale quanto? (tipo 0,5)", "r": "0,5", "exp": "cos60°=1/2."}, {"t": "Tangente de 45°", "c": "tan45°=1, porque catetos oposto e adjacente são iguais no triângulo isósceles retângulo.", "q": "Quanto é tan 45°?", "r": "1", "exp": "tan45°=1."}, {"t": "Altura com sombra", "c": "Trigonometria mede prédio sem subir: altura = distância × tan(ângulo). A 20 m, ângulo 45° → prédio de 20 m.", "q": "A 30 m de um prédio, ângulo 45°: altura? (em metros)", "r": "30", "exp": "30×tan45=30×1=30 m."}, {"t": "Identidade fundamental", "c": "sen²x + cos²x = 1, para qualquer ângulo x. Vem direto do teorema de Pitágoras no círculo unitário.", "q": "Se sen²x=0,36, quanto é cos²x? (tipo 0,64)", "r": "0,64", "exp": "1−0,36=0,64."}, {"t": "Círculo trigonométrico", "c": "Raio 1: o cosseno é a coordenada x e o seno é a y do ponto. 0°=(1,0), 90°=(0,1), 180°=(−1,0).", "q": "Quanto é sen de 90°?", "r": "1", "exp": "No topo do círculo, y=1."}];const ativo={};const ultimo={};
module.exports={name:'trigonometria',aliases:[],description:'Trigonometria: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$trigonometria* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$trigonometria <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'📐 *TRIGONOMETRIA — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$trigonometria <resposta>*');
 }};
