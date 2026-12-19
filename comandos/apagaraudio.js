// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const banco = require('../utils/audiosSalvos');
const { idDoRemetente, mesmoUsuario } = require('../utils/identidade');
const { podeAdmin } = require('../utils/grupo');

module.exports = { name: 'apagaraudio', aliases: ['deletaraudio', 'removeraudio'], description: 'Apaga um áudio guardado: $apagaraudio <nome>',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const nome = args.join(' ');
  if (!nome) { await responder(sock, jid, msg, 'Qual áudio apagar? 🗑️\nExemplo: $apagaraudio corinthians'); return; }
  const item = banco.buscar(jid, nome);
  if (!item) {
    await responder(sock, jid, msg, `Não achei o áudio *${banco.normalizarNome(nome)}* 😅\nVê os guardados com $audios`);
    return;
  }
  const eu = idDoRemetente(msg, sock);
  const meu = item.quem && eu && mesmoUsuario([item.quem], [eu]);
  if (!meu && !(await podeAdmin(sock, msg))) {
    await responder(sock, jid, msg, 'Esse áudio foi guardado por outra pessoa! Só quem guardou ou ADM apaga 🗑️');
    return;
  }
  banco.apagar(jid, nome);
  await responder(sock, jid, msg, `🗑️ Áudio *${item.nome}* apagado!`);
 } };
