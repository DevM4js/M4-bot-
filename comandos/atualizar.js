// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $atualizar (SÓ o dono de verdade: número do .env ou o próprio
// número do bot; $adddono NÃO usa): baixa a versão nova do GitHub
// oficial, atualiza o código e as dependências no terminal,
// preserva .env/sessão/dados e reinicia sozinho. Só mexe NESTA
// instalação, nunca no bot dos outros.
// $atualizar verificar -> só confere a versão
// $atualizar forcar    -> reaplica a mesma versão do GitHub
// $atualizar voltar    -> volta pra versão do GitHub (mesmo velha)
const { responder } = require('../utils/header');
const grupo = require('../utils/grupo');
const atualizador = require('../utils/atualizar');

module.exports = {
  name: 'atualizar',
  aliases: ['atualizarbot', 'updatebot'],
  description: 'Atualiza o bot sozinho pelo GitHub e reinicia (so dono)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    // Trava forte: só os dois números do .env ou mensagem do próprio
    // número do bot. Dono extra ($adddono) não atualiza código.
    const donoDeVerdade = !!(msg.key && msg.key.fromMe) || grupo.ehDonoEnv(sock, msg);
    if (!donoDeVerdade) {
      await responder(sock, jid, msg, '👑 Só o dono do bot pode usar o $atualizar.');
      return;
    }
    const arg = String((args && args[0]) || '')
      .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const modo = ['verificar', 'checar', 'ver'].includes(arg) ? 'verificar'
      : ['forcar', 'forca'].includes(arg) ? 'forcar'
      : ['voltar', 'rollback'].includes(arg) ? 'voltar'
      : 'normal';
    const resultado = await atualizador.atualizar({
      modo,
      avisar: async (texto) => { try { await responder(sock, jid, msg, texto); } catch (e) {} },
    });
    // As etapas já foram avisadas; só manda o desfecho se ele ainda
    // não foi (verificação, recusa de downgrade, já atualizado, erro).
    if (resultado && resultado.motivo !== 'atualizado' && resultado.mensagem) {
      await responder(sock, jid, msg, resultado.mensagem);
    }
  },
};
