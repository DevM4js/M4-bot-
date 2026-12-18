// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.,-]/g,'').trim();
const licoes=[{"t": "O que é x", "c": "X é um número desconhecido. Em x+5=12, isolamos: x=12−5=7. O que está somando passa subtraindo.", "q": "Resolva: x + 8 = 20", "r": "12", "exp": "x=20−8=12."}, {"t": "Equação com multiplicação", "c": "3x=21 → x=21÷3=7. O que multiplica passa dividindo.", "q": "Resolva: 4x = 36", "r": "9", "exp": "x=36÷4=9."}, {"t": "Dois passos", "c": "2x+6=20 → 2x=14 → x=7. Primeiro tire o +6, depois divida por 2.", "q": "Resolva: 2x + 4 = 18", "r": "7", "exp": "2x=14, x=7."}, {"t": "Distributiva", "c": "a(b+c)=ab+ac. Ex.: 3(x+4)=3x+12. O número de fora multiplica todos de dentro.", "q": "Quanto é 2(x+5) sem o x: o termo solto é?", "r": "10", "exp": "2×5=10, vira 2x+10."}, {"t": "Produtos notáveis", "c": "(a+b)² = a² + 2ab + b². Ex.: (x+3)² = x²+6x+9. Não é só x²+9!", "q": "Em (x+5)², o termo do meio é quantos x?", "r": "10", "exp": "2·x·5=10x."}, {"t": "Potências", "c": "x²·x³ = x⁵ (soma expoentes). (x²)³ = x⁶ (multiplica). x⁰ = 1 (para x≠0).", "q": "Quanto é 2³ × 2²?", "r": "32", "exp": "2⁵=32."}];const ativo={};const ultimo={};
module.exports={name:'algebra',aliases:[],description:'Álgebra: lição rápida com exercício',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const resp=norm(args.join(' '));
  if(ativo[jid]&&resp){const a=ativo[jid];
   if(resp===norm(a.r)||resp.replace('.',',')===norm(a.r)){delete ativo[jid];
    await responder(sock,jid,msg,'🎉 *ACERTOU!* '+a.exp+'\n━━━━━━━━━━━━━━━\n👉 Manda *$algebra* pra próxima lição!');}
   else await responder(sock,jid,msg,'❌ Não é isso. Pensa de novo:\n❓ '+a.q+'\n✍️ *$algebra <resposta>*');
   return;}
  let i;do{i=Math.floor(Math.random()*licoes.length);}while(i===ultimo[jid]);ultimo[jid]=i;const l=licoes[i];ativo[jid]=l;
  await responder(sock,jid,msg,'🔤 *ÁLGEBRA — '+l.t+'*\n━━━━━━━━━━━━━━━\n\n'+l.c+'\n\n✏️ *Exercício:* '+l.q+'\n✍️ Responda: *$algebra <resposta>*');
 }};
