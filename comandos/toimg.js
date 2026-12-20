// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $toimg: figurinha vira foto (respondendo a figurinha, mesmo
// efêmera, com a chave da mensagem original). Visualização
// única não é revelada nem convertida.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const { baixarMidia, midiaMarcadaInfo, MSG_VISUALIZACAO_UNICA } = require('../utils/midia');
module.exports = { name:'toimg', aliases:['toimage'], description:'Figurinha vira foto',
 async run(sock,msg){ const jid=msg.key.remoteJid;
  const achada=midiaMarcadaInfo(msg.message,['stickerMessage'],msg);
  if(achada&&achada.visualizacaoUnica){ await responder(sock,jid,msg,MSG_VISUALIZACAO_UNICA); return; }
  if(!achada){ await responder(sock,jid,msg,'Responde uma figurinha com $toimg'); return; }
  await responder(sock,jid,msg,vida.espera('sua foto'));
  try{ const buf=await baixarMidia(sock,msg,achada.container,{chaveMensagem:achada.chaveMensagem});
   await sock.sendMessage(jid,{image:buf,caption:'Aqui esta 👍'},{quoted:msg});
  }catch(e){ console.log('❌ $toimg: '+(e&&e.message||e)); await responder(sock,jid,msg,vida.erro('converter.')); } } };
