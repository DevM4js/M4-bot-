// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const { avisarDono } = require('../utils/dono');
module.exports={name:'bug',aliases:['relatarbug','reportar'],description:'Relata um bug do bot (chega no PV do dono)',
 async run(sock,msg,args){
  const texto=args.join(' ').trim();
  if(!texto){ await responder(sock,msg.key.remoteJid,msg,'🐛 Achou um bug?\nUse: $bug <o que aconteceu>\nEx: $bug o $play nao manda o audio'); return; }
  try{
    const ok=await avisarDono(sock,msg,'🐛 RELATO DE BUG',texto);
    if(!ok) throw new Error('sem destino');
    await responder(sock,msg.key.remoteJid,msg,vida.sorteia([
      '🐛 Recebido! Mandei o relato pro dono do bot. Obrigado por avisar! 🙏',
      '🐛 Anotado! O dono já recebeu seu relato no PV. Valeu! 🙏',
    ]));
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('mandar seu relato agora. Tenta de novo daqui a pouco.')); }
 } };
