// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db'); const config=require('../config');
module.exports={name:'setprefixomsg',aliases:['prefixomsg','setprefixmsg'],description:'Edita a mensagem do prefixo (so dono)',
 async run(sock,msg,args){
  const isOwner=require('../utils/grupo').ehDono(msg,sock);
  if(!isOwner){ await responder(sock,msg.key.remoteJid,msg,'So o dono pode editar a mensagem do prefixo.'); return; }
  const cfg=db.read('config.json',{prefix:'$',owners:[]});
  if(args[0]==='ver'){ await responder(sock,msg.key.remoteJid,msg,`Mensagem atual do prefixo:\n${cfg.prefixMsg||'(padrao)'}`); return; }
  const texto=args.join(' ');
  if(!texto){ await responder(sock,msg.key.remoteJid,msg,'Use: $setprefixomsg Caramba usaram meus comandos e nn sabe o prefixo toma logo isso {prefix}\nUse {prefix} onde vai o prefixo.\nVer atual: $setprefixomsg ver'); return; }
  cfg.prefixMsg=texto; db.write('config.json',cfg);
  await responder(sock,msg.key.remoteJid,msg,`✅ Mensagem do prefixo salva:\n${texto.replaceAll('{prefix}',cfg.prefix||'$')}`);
 } };
