// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $antipv                    -> painel (estado, mensagem, uso)
// $antipv on/off             -> liga/desliga o anti-PV
// $antipv mensagem <texto>   -> muda o aviso (@nome e @bot valem)
// $antipv mensagem padrao    -> volta o aviso padrão
// $antipv lista              -> quem já foi bloqueado pelo anti-PV
// $antipv desbloquear <num>  -> desbloqueia a pessoa
// Só o dono de verdade (números do .env / próprio número do bot).
// Ligado: estranho que mandar mensagem/comando no PV recebe o
// aviso e é bloqueado. Dono e VIP BOT são isentos; grupo não muda.
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const antipv = require('../utils/antipv');
const config = require('../config');

function semAcento(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

module.exports = {
  name: 'antipv',
  aliases: ['antiprivado', 'antipravado', 'anti-pv'],
  description: 'Bloqueia quem chamar no PV do bot (so dono)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const p = config.prefix || '$';
    const donoDeVerdade = !!(msg.key && msg.key.fromMe) || grupo.ehDonoEnv(sock, msg);
    if (!donoDeVerdade) {
      await responder(sock, jid, msg, '👑 Só o dono do bot pode usar o ' + p + 'antipv.');
      return;
    }
    const lista = Array.isArray(args) ? args : [];
    const arg = semAcento(lista[0]);
    const cfg = antipv.config();

    if (arg === 'on' || arg === 'ligar' || arg === 'ativar') {
      antipv.setOn(true);
      await responder(sock, jid, msg,
        '🚫 *Anti-PV ligado!*\nQuem mandar mensagem ou comando no PV do bot recebe o aviso e é bloqueado. Você e quem é VIP BOT continuam podendo falar no PV. 👊');
      return;
    }
    if (arg === 'off' || arg === 'desligar' || arg === 'desativar') {
      antipv.setOn(false);
      await responder(sock, jid, msg,
        '✅ *Anti-PV desligado.*\nO PV do bot voltou ao normal (quem já foi bloqueado continua bloqueado até você usar ' + p + 'antipv desbloquear <número>).');
      return;
    }
    if (arg === 'mensagem' || arg === 'msg' || arg === 'aviso') {
      const texto = lista.slice(1).join(' ').trim();
      if (!texto) {
        await responder(sock, jid, msg,
          '✏️ Escreve a mensagem depois do comando.\nEx: ' + p + 'antipv mensagem Salve @nome, PV do @bot é proibido pelo dono! 🚫\n\n@nome vira o nome da pessoa e @bot o nome do bot. Pra voltar a padrão: ' + p + 'antipv mensagem padrao');
        return;
      }
      if (semAcento(texto) === 'padrao' || semAcento(texto) === 'reset') {
        antipv.setMensagem('');
        await responder(sock, jid, msg, '✅ Aviso do anti-PV voltou pro padrão:\n\n' + antipv.montarMensagem(msg.pushName));
        return;
      }
      antipv.setMensagem(texto);
      await responder(sock, jid, msg, '✅ Mensagem do anti-PV salva! Vai chegar assim:\n\n' + antipv.montarMensagem(msg.pushName));
      return;
    }
    if (arg === 'lista' || arg === 'bloqueados') {
      const bloqueados = antipv.listaBloqueados();
      if (!bloqueados.length) {
        await responder(sock, jid, msg, '🚫 Ninguém foi bloqueado pelo anti-PV ainda.');
        return;
      }
      const linhas = bloqueados.slice(-30).map((b, i) =>
        (i + 1) + '. ' + (b.nome || 'sem nome') + ' — ' + (b.numero || b.jid));
      await responder(sock, jid, msg,
        '🚫 *Bloqueados pelo anti-PV* (' + bloqueados.length + ')\n\n' + linhas.join('\n') +
        '\n\nDesbloquear: ' + p + 'antipv desbloquear <número>');
      return;
    }
    if (arg === 'desbloquear' || arg === 'desbloqueia' || arg === 'liberar') {
      const numero = lista.slice(1).join('').trim();
      if (!numero) {
        await responder(sock, jid, msg, '✏️ Manda o número junto. Ex: ' + p + 'antipv desbloquear 41999999999\n\nA lista tá em ' + p + 'antipv lista');
        return;
      }
      const r = await antipv.desbloquear(sock, numero);
      if (!r.ok && r.motivo === 'numero') {
        await responder(sock, jid, msg, '⚠️ Número não entendi. Manda com DDD, só os números. Ex: ' + p + 'antipv desbloquear 41999999999');
        return;
      }
      if (!r.ok) {
        await responder(sock, jid, msg, '😅 Não consegui desbloquear agora (' + r.erro + '). Tenta de novo daqui a pouco.');
        return;
      }
      await responder(sock, jid, msg, '✅ Número ' + r.numero + ' desbloqueado!' +
        (antipv.config().on ? '\n\n⚠️ O anti-PV continua ligado: se a pessoa chamar no PV de novo, bloqueia de novo.' : ''));
      return;
    }

    // Sem argumento (ou desconhecido): painel bonito.
    await responder(sock, jid, msg,
      '╭━━━『 🚫 ANTI-PV 』━━━╮\n' +
      '┃ Estado: ' + (cfg.on ? '✅ ligado' : '❌ desligado') + '\n' +
      '┃ Bloqueados: ' + cfg.totalBloqueados + '\n' +
      '┃ Isentos: dono e VIP BOT\n' +
      '╰━━━━━━━━━━━━━━╯\n\n' +
      'Ligado, quem mandar mensagem ou comando no PV do bot recebe o aviso abaixo e é bloqueado no WhatsApp. Nos grupos nada muda.\n\n' +
      '📩 *Aviso atual:*\n' + antipv.montarMensagem(msg.pushName) + '\n\n' +
      p + 'antipv on — liga\n' +
      p + 'antipv off — desliga\n' +
      p + 'antipv mensagem <texto> — muda o aviso (@nome, @bot)\n' +
      p + 'antipv mensagem padrao — volta o aviso padrão\n' +
      p + 'antipv lista — quem já foi bloqueado\n' +
      p + 'antipv desbloquear <número> — desbloqueia');
  },
};
