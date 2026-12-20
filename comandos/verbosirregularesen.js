// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'verbosirregularesen',aliases:[],description:'Verbos irregulares do inglês mais usados',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇬🇧 *VERBOS IRREGULARES (EN)*\n\n_presente → passado → particípio_\nbe → was/were → been (ser/estar)\ngo → went → gone (ir)\nhave → had → had (ter)\ndo → did → done (fazer)\nsay → said → said (dizer)\nget → got → gotten (pegar/conseguir)\nmake → made → made (fazer/criar)\nknow → knew → known (saber/conhecer)\ntake → took → taken (pegar/levar)\nsee → saw → seen (ver)\ncome → came → come (vir)\ngive → gave → given (dar)\nfind → found → found (achar)\nthink → thought → thought (pensar)\nbuy → bought → bought (comprar)\neat → ate → eaten (comer)\nwrite → wrote → written (escrever)');
 } };
