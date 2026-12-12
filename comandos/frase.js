// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const FRASES=[
 'O sucesso e a soma de pequenos esforcos repetidos todos os dias.',
 'Nao espere o momento perfeito, faca o momento perfeito.',
 'Quem nao arrisca, nao petisca.',
 'A persistencia vence o talento quando o talento nao persiste.',
 'Todo dia e uma nova chance de recomecar.',
 'Voce e mais forte do que imagina.',
 'O futuro pertence a quem acredita nos seus sonhos.',
 'Feito e melhor que perfeito.',
];
module.exports={name:'frase',aliases:['motivacao','quote'],description:'Frase motivacional (sem API, responde na hora)',
 async run(sock,msg){ const f=FRASES[Math.floor(Math.random()*FRASES.length)]; await responder(sock,msg.key.remoteJid,msg,`💡 "${f}"`); } };
