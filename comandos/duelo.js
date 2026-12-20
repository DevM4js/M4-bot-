// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const prem=require('../utils/premium');
module.exports={name:'duelo',aliases:['duel'],description:'Duelo valendo 50 moedas: $duelo @pessoa',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u:eu}=r.resolverConta(msg,sock);
  const m=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[]);
  if(!m.length){ await responder(sock,jid,msg,'Use: $duelo @pessoa\nO duelo vale 50 moedas!'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===id.split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 Duelar consigo mesmo não vale!'); return; }
  if(!eu){ await responder(sock,jid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const {id:idOutro,u:outro}=r.contaDeIds(await prem.idsDaPessoa(sock,jid,m[0])); if(!outro){ await responder(sock,jid,msg,'Essa pessoa ainda nao tem conta. Ela precisa criar com $criarconta.'); return; }
  if(eu.moedas<50){ await responder(sock,jid,msg,'Voce precisa de pelo menos 50 moedas para duelar.'); return; }
  if(outro.moedas<50){ await responder(sock,jid,msg,'Essa pessoa precisa de pelo menos 50 moedas para duelar.'); return; }
  const chance=eu.classe==='guerreiro'?0.65:0.5;
  if(Math.random()<chance){
    outro.moedas-=50; r.creditar(eu,50); r.save(id,eu); r.save(idOutro,outro); r.addXP(id,15);
    await sock.sendMessage(jid,{text:`⚔️ *DUELO!*\n\nVoce venceu @${m[0].split('@')[0]} e ganhou *50 moedas*! +15 XP\n💰 Seu saldo: ${eu.moedas} moedas.`,mentions:[m[0]]},{quoted:msg});
  } else {
    eu.moedas-=50; r.creditar(outro,50); r.save(id,eu); r.save(idOutro,outro);
    await sock.sendMessage(jid,{text:`⚔️ *DUELO!*\n\nVoce perdeu para @${m[0].split('@')[0]} e perdeu *50 moedas*.\n💰 Seu saldo: ${eu.moedas} moedas.`,mentions:[m[0]]},{quoted:msg});
  } } };
