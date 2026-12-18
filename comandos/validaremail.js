// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $validaremail <email>: formato, dominio descartavel e erro de digitacao.
const { responder } = require('../utils/header');
const DESCARTAVEIS = ['tempmail.com','10minutemail.com','guerrillamail.com','mailinator.com','yopmail.com','throwaway.email','temp-mail.org','fakeinbox.com'];
const SUGESTOES = { 'gmial.com':'gmail.com','gamil.com':'gmail.com','gmail.con':'gmail.com','gmail.com.br':'gmail.com','hotmial.com':'hotmail.com','hotmai.com':'hotmail.com','outlok.com':'outlook.com','outlook.con':'outlook.com','yaho.com':'yahoo.com','yahoo.con':'yahoo.com' };
module.exports = { name: 'validaremail', aliases: ['verificaremail','emailvalido'], description: 'Valida um e-mail: $validaremail nome@gmail.com',
 async run(sock, msg, args) {
  const email = (args[0] || '').trim().toLowerCase();
  if (!email) { await responder(sock, msg.key.remoteJid, msg, '📧 Use: $validaremail nome@gmail.com'); return; }
  const formato = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  const dominio = email.split('@')[1] || '';
  const linhas = ['📧 *VALIDAÇÃO DE E-MAIL*', '━━━━━━━━━━━━━━━', '✉️ ' + email, ''];
  if (!formato) {
    linhas.push('❌ *Formato inválido.* Um e-mail é nome@dominio.com, sem espaço.');
  } else {
    linhas.push('✅ Formato certinho.');
    if (DESCARTAVEIS.includes(dominio)) linhas.push('🗑️ Domínio de e-mail *descartável/temporário*.');
    if (SUGESTOES[dominio]) linhas.push('👀 Você quis dizer *@' + SUGESTOES[dominio] + '*? Parece erro de digitação.');
    else if (!DESCARTAVEIS.includes(dominio)) linhas.push('🌐 Domínio: ' + dominio);
  }
  linhas.push('━━━━━━━━━━━━━━━', 'Confiro formato e sinais; só o dono da caixa sabe se ela existe de verdade.');
  await responder(sock, msg.key.remoteJid, msg, linhas.join('\n'));
 } };
