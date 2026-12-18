// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"bateria",aliases:["bateriacelular"],description:"Dicas pra bateria do celular durar mais",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`🔋 *BATERIA DURANDO MAIS*\n━━━━━━━━━━━━━━━\n☀️ *Brilho:* tela é o maior gasto — brilho automático ou ~50%.\n🌑 *Modo escuro:* em tela OLED/AMOLED economiza até 30%.\n📡 *Sinal fraco* faz o celular gastar o dobro procurando rede — modo avião em área sem sinal.\n🔄 *Apps em segundo plano:* restringe os que você não usa (Config. > Bateria).\n📍 *GPS/localização:* só "durante o uso" pros apps que precisam.\n🔔 *Notificações:* cada tela que acende gasta — silencia app chato.\n🌡️ *Calor é inimigo:* não usa carregando no sol/cama; bateria odeia +35°C.\n⚡ *Carregamento:* manter entre 20%–80% preserva a saúde; carga rápida só quando precisa.\n🔋 *Economia de bateria:* ativa nos 20% finais pra esticar até em casa.\n\n💡 Bateria inchada ou descarregando em 2h mesmo parada = hora de trocar. Não usa carregador pirata!`);
 } };
