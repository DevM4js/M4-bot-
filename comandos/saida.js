// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const wb=require('../utils/bemvindo');
module.exports={name:'saida',aliases:['bye','despedida','adeus'],description:'Mensagem de saida com foto e texto editavel (ADM do grupo)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const sender=require('../utils/identidade').idDoRemetente(msg,sock);
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'🔒 Opa! A saida quem configura é ADM do grupo (ou o dono do bot). Pede pra um ADM aí! 🛡️'); return; }
  const cfg=wb.get(jid); const sub=(args[0]||'').toLowerCase();
  if(sub==='on'||sub==='off'){ cfg.saida.on=sub==='on'; wb.set(jid,cfg); await responder(sock,jid,msg,`Saida ${cfg.saida.on?'ligada ✅':'desligada ❌'}`); return; }
  if(sub==='texto'){ const t=args.slice(1).join(' '); if(!t){ await responder(sock,jid,msg,'Use: $saida texto {nome} saiu do grupo.'); return; } cfg.saida.text=t; wb.set(jid,cfg); await responder(sock,jid,msg,`✅ Texto da saida salvo:\n${t}`); return; }
  if(sub==='foto'){
    // Marque foto, GIF ou vídeo curto: responda a mídia com $saida foto
    // (ou $ftback), ou mande a mídia com essa legenda. Mesmo armazenamento.
    const m=await wb.midiaMarcada(sock,msg).catch(()=>null);
    if(m){ const local=wb.salvarMidia(jid,'saida',m.buf,m.ext); cfg.saida.foto=local; wb.set(jid,cfg); await responder(sock,jid,msg,'✅ Mídia da saída salva! Agora nao precisa de link.'); return; }
    const url=args[1]||'';
    if(url.startsWith('http')){ cfg.saida.foto=url; wb.set(jid,cfg); await responder(sock,jid,msg,'✅ Foto do saida salva!'); return; }
    await responder(sock,jid,msg,'Marque uma foto, GIF ou vídeo curto: responda a mídia com $ftback (ou $saida foto), ou mande a mídia com a legenda $ftback. Tambem vale link: $saida foto https://link.jpg'); return; }
  if(sub==='semfoto'){ wb.removerMidia(jid,'saida'); await responder(sock,jid,msg,'✅ Foto da saida removida, agora so texto.'); return; }
  if(sub==='fotopessoa'){ const v=(args[1]||'').toLowerCase(); if(v!=='on'&&v!=='off'){ await responder(sock,jid,msg,'Use: $saida fotopessoa on (foto de quem sair) ou off (mídia do $ftbv/$ftback)'); return; } cfg.saida.fotoPessoa=v==='on'; wb.set(jid,cfg); await responder(sock,jid,msg,`✅ Foto da pessoa no saida: ${v==='on'?'ligada 📸':'desligada (usa a mídia marcada)'}`); return; }
  if(sub==='ver'){ await responder(sock,jid,msg,`👋 Saida: ${cfg.saida.on?'ligada ✅':'desligada ❌'}\nTexto: ${cfg.saida.text}\nFoto: ${cfg.saida.fotoPessoa===false?(cfg.saida.foto||'nenhuma'):'foto de perfil da pessoa 📸'}`); return; }
  if(sub==='teste'){ await wb.enviar(sock,jid,'saida', sender, 'este grupo'); return; }
  await responder(sock,jid,msg,`👋 *Saida (so ADM)*\n\n$saida on / off\n$saida texto {nome} saiu do grupo {grupo}!\n$ftback — foto/GIF da saída (marque a mídia)\n$saida semfoto\n$saida ver\n$saida teste`);
 } };
