// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'sistemarespiratorio',aliases:[],description:'Sistema respiratório e troca gasosa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🫁 *SISTEMA RESPIRATÓRIO*\n\nNariz/boca → faringe → laringe → traqueia → brônquios → bronquíolos → alvéolos.\nNos alvéolos acontece a *hematose*: oxigênio entra no sangue e gás carbônico sai.\nO diafragma é o músculo principal da respiração: contrai, o ar entra; relaxa, o ar sai.');
 } };
