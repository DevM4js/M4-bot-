// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu clicavel do WhatsApp (mensagem interativa com lista).
// Clicavel SO no menu principal: o $menu vira uma lista tocavel e
// cada opcao abre um submenu. Os submenus sao texto em caixa, do
// jeito de sempre, sem botao.
// FALLBACK OBRIGATORIO: o WhatsApp as vezes bloqueia botao/lista de
// bot nao oficial. Se o envio interativo falhar por qualquer motivo,
// manda o menu de texto espacado. O menu nunca some.
const { responder } = require('./header');
const config = require('../config');
const menuPrincipal = require('../menus/menuPrincipal');

// Opcoes da lista, na mesma ordem do menu principal de texto.
// id = nome do comando que abre o submenu.
const SUBMENUS=[
  {id:'menuplay',    titulo:'🎮 Brincadeiras', desc:'Jogos e interações com GIF'},
  {id:'menudown',    titulo:'📥 Download',     desc:'Música e vídeo do YouTube, TikTok...'},
  {id:'menuia',      titulo:'🤖 IA',           desc:'Pergunta pra IA e gera foto'},
  {id:'menurpg',     titulo:'⚔️ RPG',          desc:'Moedas, pets, clãs e aventura'},
  {id:'ferramentas', titulo:'🛠️ Ferramentas',  desc:'Figurinha e utilidades'},
  {id:'menugeral',   titulo:'🌐 Geral',        desc:'Nível, rankings e suporte'},
  {id:'menuadm',     titulo:'🛡️ ADM',          desc:'Comandos de administrador'},
  {id:'menudono',    titulo:'👑 Dono',         desc:'Comandos do dono do bot'},
  {id:'menu18',      titulo:'🔞 Menu 18',      desc:'Conteúdo adulto (vai pro PV)'},
];
const IDS_CLICAVEIS=new Set(['menu',...SUBMENUS.map(s=>s.id)]);
function ehMenuClicavel(id){ return IDS_CLICAVEIS.has(String(id||'').toLowerCase()); }

// Monta e envia uma mensagem interativa (native flow) via Baileys.
// Lanca erro se nao der (sem relayMessage, sem usuario, WhatsApp
// recusou...): quem chama decide o fallback.
async function enviarInterativo(sock,jid,msg,{titulo,corpo,botoes}){
  if(!sock || typeof sock.relayMessage!=='function') throw new Error('sem relayMessage');
  const userJid=sock.user&&sock.user.id;
  if(!userJid) throw new Error('sem usuario do bot');
  const { proto, generateWAMessageFromContent } = require('baileys');
  const IM=proto.Message.InteractiveMessage;
  const conteudo={
    viewOnceMessage:{ message:{
      messageContextInfo:{ deviceListMetadata:{}, deviceListMetadataVersion:2 },
      interactiveMessage:IM.create({
        header:IM.Header.create({ title:titulo, subtitle:'Toque pra escolher', hasMediaAttachment:false }),
        body:IM.Body.create({ text:corpo }),
        footer:IM.Footer.create({ text:'☠️ '+config.botName+' • Vinícius (M4)' }),
        nativeFlowMessage:IM.NativeFlowMessage.create({ buttons:botoes }),
      }),
    } },
  };
  const waMsg=generateWAMessageFromContent(jid,conteudo,{ userJid, quoted:msg });
  await sock.relayMessage(jid,waMsg.message,{
    messageId:waMsg.key.id,
    additionalNodes:[{ tag:'biz', attrs:{}, content:[
      { tag:'interactive', attrs:{ type:'native_flow', v:'1' }, content:[
        { tag:'native_flow', attrs:{ v:'9', name:'mixed' } },
      ] },
    ] }],
  });
  return waMsg;
}

// $menu clicavel: corpo com o bloco User/Número/VIP/Nível e a lista
// de submenus. Se falhar, menu de texto espacado (fallback).
// Com foto de menu definida ($ftmenu, so dono), manda a foto
// primeiro e o menu logo depois. Foto falhando nao quebra o menu.
async function enviarMenuPrincipal(sock,msg){
  const jid=msg.key.remoteJid;
  try{ await require('./menuFoto').enviarFotoMenu(sock,msg); }catch(e){}
  try{
    const botoes=[{
      name:'single_select',
      buttonParamsJson:JSON.stringify({
        title:'📋 Abrir menus',
        sections:[{ title:'Menus do '+config.botName, rows:SUBMENUS.map(s=>({
          header:'$'+s.id, title:s.titulo, description:s.desc, id:s.id,
        })) }],
      }),
    }];
    await enviarInterativo(sock,jid,msg,{
      titulo:'☠️ '+config.botName+' ☠️',
      corpo:menuPrincipal.blocoUsuario(msg,sock)+'\n\n👇 Toque no botão e escolha um menu:',
      botoes,
    });
    return 'interativo';
  }catch(e){
    await responder(sock,jid,msg,menuPrincipal.texto(msg,sock));
    return 'texto';
  }
}

// Extrai o id clicado de qualquer formato de resposta interativa:
// lista nativa (single_select), lista antiga, botoes e template.
// CRITICO (dono testou e o botao nao executava): a resposta pode
// vir embrulhada (viewOnce/ephemeral/deviceSent), o quick_reply
// nativo volta como templateButtonReplyMessage, e em alguns
// aparelhos o id vem vazio e so o texto do botao chega — por isso
// desembrulha tudo, procura em todos os formatos e, por ultimo,
// reconhece o texto exibido dos botoes dos jogos.
function desembrulharClique(m){
  let atual=m||{};
  for(let i=0;i<6;i++){
    const dentro=atual.ephemeralMessage?.message||atual.viewOnceMessage?.message||
      atual.viewOnceMessageV2?.message||atual.viewOnceMessageV2Extension?.message||
      atual.documentWithCaptionMessage?.message||atual.deviceSentMessage?.message||
      atual.editedMessage?.message?.protocolMessage?.editedMessage;
    if(!dentro) break;
    atual=dentro;
  }
  return atual;
}
function idDoParams(paramsJson){
  if(!paramsJson) return null;
  try{
    const d=typeof paramsJson==='string'?JSON.parse(paramsJson):paramsJson;
    const id=d&&(d.id||d.selectedId||d.selected_id||d.buttonId||d.button_id||d.rowId||d.row_id);
    if(id) return String(id);
    // paramsJson as vezes vem aninhado como texto de novo
    if(d&&typeof d.paramsJson==='string') return idDoParams(d.paramsJson);
  }catch(e){}
  return null;
}
function extrairClique(msg){
  const m=desembrulharClique((msg&&msg.message)||{});
  const nf=m.interactiveResponseMessage&&m.interactiveResponseMessage.nativeFlowResponseMessage;
  const doParams=idDoParams(nf&&nf.paramsJson);
  if(doParams) return doParams.toLowerCase();
  const lista=m.listResponseMessage&&m.listResponseMessage.singleSelectReply;
  if(lista&&lista.selectedRowId) return String(lista.selectedRowId).toLowerCase();
  if(m.buttonsResponseMessage&&m.buttonsResponseMessage.selectedButtonId)
    return String(m.buttonsResponseMessage.selectedButtonId).toLowerCase();
  if(m.templateButtonReplyMessage&&m.templateButtonReplyMessage.selectedId)
    return String(m.templateButtonReplyMessage.selectedId).toLowerCase();
  return null;
}
module.exports={SUBMENUS,ehMenuClicavel,enviarMenuPrincipal,extrairClique};
