// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'prefixo',aliases:['prefix','qualprefixo'],description:'Mostra o prefixo do bot (mensagem editavel)',
 async run(sock,msg){
  const cfg=db.read('config.json',{prefix:'$',prefixMsg:''});
  const prefix=cfg.prefix||'$';
  const texto=(cfg.prefixMsg||'Caramba usaram meus comandos e nn sabe o prefixo toma logo isso {prefix}').replaceAll('{prefix}',prefix).replaceAll('{prefixo}',prefix);
  await responder(sock,msg.key.remoteJid,msg,texto);
 } };
