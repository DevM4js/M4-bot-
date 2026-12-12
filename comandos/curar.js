// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'curar',aliases:['heal'],description:'Curar HP com poção ou pagando moedas',
 async run(sock,msg){
  const {id,u}=r.resolverConta(msg,sock);
  if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const max=r.vidaMax(u);
  if(u.vida>=max){ await responder(sock,msg.key.remoteJid,msg,`❤️ Seu HP já tá cheio: ${u.vida}/${max}. Bora pro $boss 👹`); return; }
  // Usa a menor pocao de cura que resolve (ou a maior que tiver)
  const faltaHp=max-u.vida;
  const pocoes=u.inventario.map((idItem,idx)=>({item:r.itemPorId(idItem),idx}))
    .filter(x=>x.item&&x.item.tipo==='consumivel'&&x.item.efeito==='cura')
    .sort((a,b)=>a.item.cura-b.item.cura);
  const escolhida=pocoes.find(x=>x.item.cura>=faltaHp)||pocoes[pocoes.length-1];
  if(escolhida){
    u.inventario.splice(escolhida.idx,1);
    const antes=u.vida;
    u.vida=Math.min(max,u.vida+escolhida.item.cura);
    r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`${escolhida.item.emoji} Você usou *${escolhida.item.nome}*!\n❤️ HP: ${antes} → ${u.vida}/${max}`);
    return;
  }
  // Sem pocao: paga 1 moeda a cada 2 HP que faltam
  const falta=max-u.vida;
  const custo=Math.ceil(falta/2);
  if(u.moedas<custo){
    const curaPossivel=u.moedas*2;
    if(curaPossivel<=0){ await responder(sock,msg.key.remoteJid,msg,`💸 Sem poção e sem moedas pra curar 😅\nSeu HP regenera sozinho com o tempo, ou compra poção na $loja.`); return; }
    u.moedas=0; u.vida+=curaPossivel; r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`🏥 Cura parcial com o que você tinha!\n❤️ HP agora: ${u.vida}/${max} • 💰 Saldo: 0 moedas`);
    return;
  }
  u.moedas-=custo; u.vida=max; r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`🏥 HP restaurado por ${custo} moedas!\n❤️ HP: ${u.vida}/${max} • 💰 Saldo: ${u.moedas} moedas`);
 } };
