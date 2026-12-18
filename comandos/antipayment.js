// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-payment do grupo (so ADM ou dono liga/desliga):
// $antipayment on   -> liga a protecao contra flood de pagamento
//                      invisivel (apaga e bane quem mandar)
// $antipayment off  -> desliga neste grupo
// $antipayment      -> mostra se esta ligado
// Vem LIGADO por padrao em todo grupo. A deteccao fica em
// utils/antipayment.js (hook no index.js).
const { responder } = require('../utils/header');
const antipayment = require('../utils/antipayment');
const grupo = require('../utils/grupo');
module.exports={name:'antipayment',aliases:['antipagamento'],description:'Anti-payment: apaga e bane flood de pagamento invisivel (so ADM)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const arg=(args[0]||'').toLowerCase();
  if(!arg){
    await responder(sock,jid,msg,`🛡️ *ANTI-PAYMENT*\n\nEstado: *${antipayment.ligado(jid)?'ligado ✅':'desligado ❌'}*\n\nLigado (é o padrão), flood de pagamento invisível e menção em massa escondida são apagados na hora e quem mandou é banido. ADM e dono são isentos, e o bot precisa ser ADM do grupo.\nUse: $antipayment on ou $antipayment off`);
    return;
  }
  if(arg!=='on'&&arg!=='off'){
    await responder(sock,jid,msg,'Use: $antipayment on ou $antipayment off');
    return;
  }
  if(!(await grupo.podeAdmin(sock,msg))){
    await responder(sock,jid,msg,'Só ADM do grupo (ou o dono) pode mudar o anti-payment.');
    return;
  }
  antipayment.setLigado(jid,arg==='on');
  await responder(sock,jid,msg,arg==='on'
    ? '🛡️ Anti-payment ligado! Flood de pagamento invisível aqui é apagado e quem mandar é banido.'
    : '🛡️ Anti-payment desligado neste grupo.');
 }};
