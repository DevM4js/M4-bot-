// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $midia18 grupo -> midia +18 entregue no grupo mesmo (padrao)
// $midia18 pv    -> midia +18 redirecionada pro PV de quem pediu
// So o dono (qualquer um dos dois numeros do .env) muda isso.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const grupo = require('../utils/grupo');
const { modoMidia18, setModoMidia18 } = require('../utils/nsfw');
module.exports = { name:'midia18', aliases:['midia18modo'], description:'Onde vai a midia +18: grupo ou PV (so dono)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!grupo.ehDono(msg,sock)){
    await responder(sock,jid,msg,'🔒 Só o dono escolhe onde vai a mídia +18 👑');
    return;
  }
  const arg=((args||[])[0]||'').toLowerCase();
  if(arg==='grupo'){
    setModoMidia18('grupo');
    await responder(sock,jid,msg,'📩 Mídia +18 agora vai NO GRUPO mesmo!\n'+vida.SEP+'\nPediu no grupo, recebe no grupo.\nPra voltar pro PV: $midia18 pv');
    return;
  }
  if(arg==='pv'||arg==='privado'){
    setModoMidia18('pv');
    await responder(sock,jid,msg,'📩 Mídia +18 agora vai pro PV de quem pedir!\n'+vida.SEP+'\nPediu no grupo, recebe no privado.\nPra voltar pro grupo: $midia18 grupo');
    return;
  }
  const atual=modoMidia18();
  await responder(sock,jid,msg,(atual==='grupo'?'📩 A mídia +18 tá indo NO GRUPO mesmo.':'📩 A mídia +18 tá indo pro PV de quem pede.')+'\n'+vida.SEP+'\n$midia18 grupo — entrega no grupo\n$midia18 pv — entrega no privado');
 } };
