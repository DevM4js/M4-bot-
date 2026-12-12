// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const lista=['Eu nunca fiquei acordado a noite toda jogando.','Eu nunca menti que estava doente para nao ir a escola.','Eu nunca comi a ultima fatia de pizza escondido.','Eu nunca dancei sozinho no quarto.','Eu nunca esqueci o aniversario de alguem importante.','Eu nunca fingi que estava dormindo para nao ajudar em casa.','Eu nunca ri de uma piada sem entender.','Eu nunca mandei mensagem para a pessoa errada.','Eu nunca fiquei com vergonha de tropecar na rua.','Eu nunca comi doce antes do almoco.','Eu nunca vi um filme so para ver o final.','Eu nunca sonhei que estava voando.'];
module.exports={name:'eununca',aliases:['nunca'],description:'Eu nunca... (brincadeira)',
 async run(sock,msg){ await responder(sock,msg.key.remoteJid,msg,`🙈 *EU NUNCA...*\n\n${lista[Math.floor(Math.random()*lista.length)]}\n\nQuem ja fez, perde um ponto! 😂`); } };
