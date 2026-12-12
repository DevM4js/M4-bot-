// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { avisarDono } = require('../utils/dono');
module.exports={name:'indicacao',aliases:['indicar','sugestao','sugerir'],description:'Indica um comando futuro (chega no PV do dono)',
 async run(sock,msg,args){
  const texto=args.join(' ').trim();
  if(!texto){ await responder(sock,msg.key.remoteJid,msg,'💡 Quer indicar um comando novo?\nUse: $indicacao <sua ideia>\nEx: $indicacao comando de figurinha animada'); return; }
  try{
    const ok=await avisarDono(sock,msg,'💡 INDICAÇÃO DE COMANDO',texto);
    if(!ok) throw new Error('sem destino');
    await responder(sock,msg.key.remoteJid,msg,vida.sorteia([
      '💡 Recebido! Mandei sua indicação pro dono do bot. Obrigado! 🙏',
      '💡 Boa ideia! Já chegou no PV do dono. Valeu! 🙏',
    ]));
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('mandar sua indicação agora. Tenta de novo daqui a pouco.')); }
 } };
