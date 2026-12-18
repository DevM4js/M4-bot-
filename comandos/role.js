// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $role sábado barzinho 20h: marca rolê e gera código.
// $role entrar CODIGO / sair / cancelar CODIGO / lista também valem.
const role = require('../utils/role');
module.exports = { name: 'role', aliases: ['marcarrole', 'criarrole', 'novorole'], description: 'Marcar rolê com código: $role sábado barzinho 20h',
 async run(sock, msg, args) {
  const sub = String((args && args[0]) || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (sub === 'entrar') return role.entrar(sock, msg, args[1]);
  if (sub === 'sair') return role.sair(sock, msg, args[1]);
  if (sub === 'cancelar') return role.cancelar(sock, msg, args[1]);
  if (sub === 'lista' || sub === 'listar' || sub === 'ver') return role.listar(sock, msg, args[1]);
  const resto = (sub === 'criar' || sub === 'marcar' || sub === 'novo') ? args.slice(1) : args;
  return role.criar(sock, msg, resto);
 } };
