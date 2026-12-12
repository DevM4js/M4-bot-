// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const wb=require('../utils/bemvindo');
module.exports={name:'bemvindo',aliases:['welcome'],description:'Boas-vindas com foto e texto editavel (ADM do grupo)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const sender=require('../utils/identidade').idDoRemetente(msg,sock);
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 Opa! O bem-vindo quem configura é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️'); return; }
  const cfg=wb.get(jid); const sub=(args[0]||'').toLowerCase();
  if(sub==='on'||sub==='off'){ cfg.bemvindo.on=sub==='on'; wb.set(jid,cfg); await responder(sock,jid,msg,`Bem-vindo ${cfg.bemvindo.on?'ligado ✅':'desligado ❌'}`); return; }
  if(sub==='texto'){ const t=args.slice(1).join(' '); if(!t){ await responder(sock,jid,msg,'Use: $bemvindo texto Bem-vindo, {nome}!'); return; } cfg.bemvindo.text=t; wb.set(jid,cfg); await responder(sock,jid,msg,`✅ Texto do bem-vindo salvo:\n${t}\n\nUse {nome} pro nome e {grupo} pro nome do grupo.`); return; }
  if(sub==='foto'){
    // Marque foto, GIF ou vídeo curto: responda a mídia com $bemvindo foto
    // (ou $ftbv), ou mande a mídia com essa legenda. Mesmo armazenamento.
    const m=await wb.midiaMarcada(sock,msg).catch(()=>null);
    if(m){ const local=wb.salvarMidia(jid,'bemvindo',m.buf,m.ext); cfg.bemvindo.foto=local; wb.set(jid,cfg); await responder(sock,jid,msg,'✅ Mídia do bem-vindo salva! Agora nao precisa de link.'); return; }
    const url=args[1]||'';
    if(url.startsWith('http')){ cfg.bemvindo.foto=url; wb.set(jid,cfg); await responder(sock,jid,msg,'✅ Foto do bemvindo salva!'); return; }
    await responder(sock,jid,msg,'Marque uma foto, GIF ou vídeo curto: responda a mídia com $ftbv (ou $bemvindo foto), ou mande a mídia com a legenda $ftbv. Tambem vale link: $bemvindo foto https://link.jpg'); return; }
  if(sub==='semfoto'){ wb.removerMidia(jid,'bemvindo'); await responder(sock,jid,msg,'✅ Foto do bem-vindo removida, agora so texto.'); return; }
  if(sub==='fotopessoa'){ const v=(args[1]||'').toLowerCase(); if(v!=='on'&&v!=='off'){ await responder(sock,jid,msg,'Use: $bemvindo fotopessoa on (foto de quem entrar) ou off (mídia do $ftbv/$ftback)'); return; } cfg.bemvindo.fotoPessoa=v==='on'; wb.set(jid,cfg); await responder(sock,jid,msg,`✅ Foto da pessoa no bemvindo: ${v==='on'?'ligada 📸':'desligada (usa a mídia marcada)'}`); return; }
  if(sub==='ver'){ await responder(sock,jid,msg,`👋 Bem-vindo: ${cfg.bemvindo.on?'ligado ✅':'desligado ❌'}\nTexto: ${cfg.bemvindo.text}\nFoto: ${cfg.bemvindo.fotoPessoa===false?(cfg.bemvindo.foto||'nenhuma'):'foto de perfil da pessoa 📸'}`); return; }
  if(sub==='teste'){ await wb.enviar(sock,jid,'bemvindo', sender, 'este grupo'); return; }
  await responder(sock,jid,msg,`👋 *Bem-vindo (so ADM)*\n\n$bemvindo on / off\n$bemvindo texto Bem-vindo, {nome} ao {grupo}!\n$ftbv — foto/GIF do bem-vindo (marque a mídia)\n$bemvindo semfoto\n$bemvindo ver\n$bemvindo teste`);
 } };
