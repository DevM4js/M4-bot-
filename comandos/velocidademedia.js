// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'velocidademedia',aliases:[],description:'Velocidade média (distância e tempo)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$velocidademedia 120 2');
const [dist,tempo]=args.map(x=>Number(String(x).replace(',','.')));
if(!(dist>=0)||!(tempo>0)) return responder(sock,jid,msg,'📌 Use: $velocidademedia <km> <horas>\nEx.: $velocidademedia 120 2');
const vm=dist/tempo;
return responder(sock,jid,msg,'🚗 *VELOCIDADE MÉDIA*\n\nVm = Δs/Δt = '+dist+' km ÷ '+tempo+' h\n= *'+vm.toFixed(1).replace('.',',')+' km/h* ('+(vm/3.6).toFixed(1).replace('.',',')+' m/s)');
 } };
