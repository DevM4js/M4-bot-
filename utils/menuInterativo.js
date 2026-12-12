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
        footer:IM.Footer.create({ text:'☠️ M4 BOT • Vinícius (M4)' }),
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
        sections:[{ title:'Menus do M4 BOT', rows:SUBMENUS.map(s=>({
          header:'$'+s.id, title:s.titulo, description:s.desc, id:s.id,
        })) }],
      }),
    }];
    await enviarInterativo(sock,jid,msg,{
      titulo:'☠️ M4 BOT ☠️',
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
function extrairClique(msg){
  const m=(msg&&msg.message)||{};
  try{
    const nf=m.interactiveResponseMessage&&m.interactiveResponseMessage.nativeFlowResponseMessage;
    if(nf&&nf.paramsJson){
      const dados=JSON.parse(nf.paramsJson);
      if(dados&&dados.id) return String(dados.id).toLowerCase();
    }
  }catch(e){}
  const lista=m.listResponseMessage&&m.listResponseMessage.singleSelectReply;
  if(lista&&lista.selectedRowId) return String(lista.selectedRowId).toLowerCase();
  if(m.buttonsResponseMessage&&m.buttonsResponseMessage.selectedButtonId)
    return String(m.buttonsResponseMessage.selectedButtonId).toLowerCase();
  if(m.templateButtonReplyMessage&&m.templateButtonReplyMessage.selectedId)
    return String(m.templateButtonReplyMessage.selectedId).toLowerCase();
  return null;
}
module.exports={SUBMENUS,ehMenuClicavel,enviarMenuPrincipal,extrairClique};
