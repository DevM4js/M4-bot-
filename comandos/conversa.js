// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $conversa off -> o bot para de responder conversando (so comandos)
// $conversa on  -> volta a responder quando citam/mencionam o bot
// $conversa     -> mostra o estado atual
// No grupo: ADM do grupo ou dono, vale so pra aquele grupo.
// No PV: so o dono, vale GLOBAL (todos os grupos e PVs).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const grupo = require('../utils/grupo');
const conversa = require('../utils/conversa');
module.exports = { name:'conversa', aliases:['conversaautomatica'], description:'Liga/desliga o bot conversando (ADM no grupo, dono no PV = global)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  const ehGrupo=jid.endsWith('@g.us');
  const ehDono=grupo.ehDono(msg,sock);
  const arg=((args||[])[0]||'').toLowerCase();
  const ligar=['on','ligar','liga','ativar','ativa'].includes(arg);
  const desligar=['off','desligar','desliga','desativar','desativa'].includes(arg);

  if(ehGrupo){
    if(!ehDono && !(await grupo.podeAdmin(sock,msg))){
      await responder(sock,jid,msg,'🔒 Só ADM do grupo (ou o dono) liga e desliga a conversa do bot aqui 🛡️');
      return;
    }
    if(ligar||desligar){
      conversa.setGrupo(jid,ligar);
      if(desligar){
        await responder(sock,jid,msg,'🤫 Conversa do bot DESLIGADA neste grupo!\n'+vida.SEP+'\nAgora ele só responde comandos, nada de responder conversando.\nPra voltar: $conversa on');
      }else{
        await responder(sock,jid,msg,'💬 Conversa do bot LIGADA neste grupo!\n'+vida.SEP+'\nCitou ou mencionou o bot, ele responde conversando.\nPra desligar: $conversa off');
      }
      return;
    }
    const ajuste=conversa.ajusteGrupo(jid);
    const estado=conversa.ligada(jid);
    await responder(sock,jid,msg,(estado?'💬 A conversa do bot tá LIGADA neste grupo.':'🤫 A conversa do bot tá DESLIGADA neste grupo.')
      +(ajuste===null?'\n(sem ajuste próprio do grupo: vale o global, que tá '+(conversa.globalLigada()?'ligado':'desligado — o padrão é desligado, só comandos')+')':'')
      +'\n'+vida.SEP+'\n$conversa off — só comandos, sem conversa\n$conversa on — volta a conversar');
    return;
  }

  // PV: so o dono, e vale global.
  if(!ehDono){
    await responder(sock,jid,msg,'🔒 Só o dono liga e desliga a conversa do bot no PV 👑\nNum grupo, um ADM pode usar $conversa off pra desligar só naquele grupo.');
    return;
  }
  if(ligar||desligar){
    conversa.setGlobal(ligar);
    await responder(sock,jid,msg,ligar
      ? '💬 Conversa do bot LIGADA no GLOBAL!\n'+vida.SEP+'\nEle volta a responder conversando nos grupos e PVs (grupo que desligou continua desligado).\nPra desligar tudo: $conversa off'
      : '🤫 Conversa do bot DESLIGADA no GLOBAL!\n'+vida.SEP+'\nEm todo lugar ele só responde comandos agora, nada de conversa automática.\nPra voltar: $conversa on');
    return;
  }
  await responder(sock,jid,msg,(conversa.globalLigada()?'💬 A conversa do bot tá LIGADA no global.':'🤫 A conversa do bot tá DESLIGADA no global.')
    +'\n'+vida.SEP+'\n$conversa off — desliga em todo lugar, só comandos\n$conversa on — volta a conversar\nNum grupo, ADM usa o mesmo comando só pra aquele grupo.');
 } };
