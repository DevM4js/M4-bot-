// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ftmenu (SÓ DONO): marca uma foto e ela vira a foto do menu
// principal. Aceita de todos os jeitos: foto com a legenda $ftmenu
// ou respondendo uma foto com $ftmenu. Com foto definida, o $menu
// manda a foto primeiro e o menu clicável logo depois.
// $ftmenu remover volta ao normal. Nunca fica em silêncio: sem foto,
// sem permissão ou falha de download, sempre responde explicando.
const { responder }=require('../utils/header');
const vida=require('../utils/vida');
const menuFoto=require('../utils/menuFoto');
const { baixarMidia, midiaMarcada, MSG_VISUALIZACAO_UNICA }=require('../utils/midia');
module.exports={name:'ftmenu',aliases:['fotomenu','menufoto'],description:'Foto do menu principal (marque a foto, só dono)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!require('../utils/grupo').ehDono(msg,sock)){
    await responder(sock,jid,msg,'🔒 Opa! A foto do menu quem troca é só o dono do bot 👑\n'+vida.SEP+'\nSe você é o dono e caiu aqui, confere se os números estão gravados no .env e manda $meustatus pra ver como o bot te enxerga.');
    return;
  }
  const sub=((args||[])[0]||'').toLowerCase();
  if(sub==='remover'||sub==='semfoto'||sub==='apagar'){
    menuFoto.remover();
    await responder(sock,jid,msg,'✅ Foto do menu removida. O $menu voltou ao normal.');
    return;
  }
  const container=midiaMarcada(msg.message,['imageMessage']);
  if(container&&container.visualizacaoUnica){ await responder(sock,jid,msg,MSG_VISUALIZACAO_UNICA); return; }
  if(!container){
    await responder(sock,jid,msg,
      `📸 Pra trocar a foto do menu, sem link:\n${vida.SEP}\n`+
      `1️⃣ Manda a foto com a legenda $ftmenu\n`+
      `2️⃣ Ou responde uma foto já enviada com $ftmenu\n\n`+
      `Pra tirar: $ftmenu remover`);
    return;
  }
  let buf=null;
  try{
    buf=await baixarMidia(sock,msg,container);
  }catch(e){
    console.log('❌ Erro no $ftmenu ao baixar a foto:', e&&e.message?e.message:e);
    await responder(sock,jid,msg,'Eita, achei a foto mas não consegui baixar ela 😅\n'+vida.SEP+'\nIsso acontece quando a foto é antiga e expirou no WhatsApp. Manda a foto de novo, fresquinha, com a legenda $ftmenu.');
    return;
  }
  if(!buf||!buf.length){
    await responder(sock,jid,msg,'Eita, a foto veio vazia 😅\n'+vida.SEP+'\nManda outra foto com a legenda $ftmenu que eu salvo na hora.');
    return;
  }
  try{
    menuFoto.salvar(buf);
  }catch(e){
    console.log('❌ Erro no $ftmenu ao salvar a foto:', e&&e.message?e.message:e);
    await responder(sock,jid,msg,'Baixei a foto, mas não consegui salvar ela no aparelho 😅\n'+vida.SEP+'\nConfere se tem espaço livre no celular e tenta de novo com $ftmenu.');
    return;
  }
  await responder(sock,jid,msg,'✅ Foto do menu salva! 🎉\nAgora o $menu manda ela primeiro e o menu clicável logo depois. Testa aí 👀');
 } };
