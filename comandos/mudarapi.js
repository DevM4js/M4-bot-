// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Troca a URL de uma API do bot sem mexer no codigo (so dono).
// A troca fica salva em database/apis.json e vale na hora.
// $mudarapi              -> lista as APIs e a URL atual de cada uma
// $mudarapi ia <url>     -> troca a URL da API "ia"
// $mudarapi ia padrao    -> volta para a URL padrao
const { responder } = require('../utils/header');
const config=require('../config');
const apis=require('../utils/apis');
module.exports={name:'mudarapi',aliases:['setapi','trocarapi'],description:'Troca a URL de uma API do bot (so dono)',
 async run(sock,msg,args){
  const isOwner=require('../utils/grupo').ehDono(msg,sock);
  if(!isOwner){ await responder(sock,msg.key.remoteJid,msg,'So o dono pode usar.'); return; }
  const lista=apis.listar();
  const nome=(args[0]||'').toLowerCase();
  if(!nome){
    const linhas=lista.map(a=>`• ${a.nome} — ${a.url}${a.trocada?' (trocada)':''}`);
    await responder(sock,msg.key.remoteJid,msg,`🌐 *APIS DO BOT*\n\n${linhas.join('\n')}\n\nTrocar: $mudarapi <nome> <nova-url>\nVoltar ao padrão: $mudarapi <nome> padrao`);
    return;
  }
  if(!apis.existe(nome)){
    await responder(sock,msg.key.remoteJid,msg,`API "${nome}" não existe 😅\nNomes válidos: ${lista.map(a=>a.nome).join(', ')}`);
    return;
  }
  const valor=(args[1]||'').trim();
  if(!valor){
    await responder(sock,msg.key.remoteJid,msg,`Use: $mudarapi ${nome} <nova-url>\nOu: $mudarapi ${nome} padrao\nURL atual: ${apis.get(nome)}`);
    return;
  }
  if(['padrao','padrão'].includes(valor.toLowerCase())){
    apis.reset(nome);
    await responder(sock,msg.key.remoteJid,msg,`✅ API *${nome}* voltou para a URL padrão:\n${apis.get(nome)}`);
    return;
  }
  if(!/^https?:\/\//i.test(valor)){
    await responder(sock,msg.key.remoteJid,msg,'A URL precisa começar com http:// ou https:// 😅');
    return;
  }
  apis.set(nome,valor);
  await responder(sock,msg.key.remoteJid,msg,`✅ API *${nome}* trocada!\nNova URL: ${apis.get(nome)}\n\nTesta com $apis pra ver se tá online.`);
 } };
