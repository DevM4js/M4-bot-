// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $tarefas: Lista de tarefas pessoal: $tarefas add/concluir/lista
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'tarefas', aliases: [], description: 'Lista de tarefas pessoal: $tarefas add/concluir/lista',
  async run(sock, msg, args) { return frente4.handlers.tarefas(sock, msg, args); } };
