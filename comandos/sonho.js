// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const lista={'cachorro':'Lealdade e amizade. Alguem proximo quer te ajudar.','gato':'Independencia e intuicao. Confie no seu instinto.','agua':'Emocoes. Agua limpa = calma; agua suja = confusao.','voar':'Liberdade e vontade de vencer. Voce quer ir alem.','dente':'Ansiedade ou medo de perder algo importante.','dinheiro':'Preocupacao com as financas ou desejo de prosperidade.','cobra':'Transformacao ou alerta: cuidado com falsidade por perto.','festa':'Alegria e celebracao chegando.','chuva':'Limpeza e renovacao. Coisas boas vindo.','escola':'Aprendizado. Voce esta revendo o passado.','carro':'Controle da sua vida. Quem dirige e voce?','fogo':'Paixao e energia, mas cuidado com a raiva.','mar':'Emocoes profundas. O mar calmo e paz; agitado e tensao.','bebe':'Novos comecos e projetos nascendo.','morte':'Fim de um ciclo e comeco de outro. Nao e pressagio ruim.'};
module.exports={name:'sonho',aliases:['sonhos','interpretarsonho'],description:'O que significa o seu sonho (interpretacao popular)',
 async run(sock,msg,args){ const t=args.join(' ').toLowerCase(); if(!t){ await responder(sock,msg.key.remoteJid,msg,'Use: $sonho <o que voce sonhou>\nEx: $sonho cachorro\n\nSonhos conhecidos: '+Object.keys(lista).join(', ')); return; }
  const chave=Object.keys(lista).find(k=>t.includes(k));
  if(!chave){ await responder(sock,msg.key.remoteJid,msg,'🌙 Nao conheco esse sonho ainda.\nSonhos conhecidos: '+Object.keys(lista).join(', ')); return; }
  await responder(sock,msg.key.remoteJid,msg,`🌙 *SONHOU COM ${chave.toUpperCase()}?*\n\n${lista[chave]}\n\nInterpretacao popular, so para diversao.`); } };
