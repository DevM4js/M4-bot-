// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $gerarcnpj: gera CNPJ valido pra teste (ficticio).
const { responder } = require('../utils/header');

function digitoCPF(n, pesoInicial) {
  let soma = 0;
  for (let i = 0; i < n.length; i++) soma += Number(n[i]) * (pesoInicial - i);
  const resto = (soma * 10) % 11;
  return resto === 10 ? 0 : resto;
}
function cpfValido(cpf) {
  const d = String(cpf || '').replace(/\D/g, '');
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  return digitoCPF(d.slice(0, 9), 10) === Number(d[9]) && digitoCPF(d.slice(0, 10), 11) === Number(d[10]);
}
function gerarCPF() {
  let base = '';
  for (let i = 0; i < 9; i++) base += Math.floor(Math.random() * 10);
  const d1 = digitoCPF(base, 10);
  const d2 = digitoCPF(base + d1, 11);
  return base + d1 + d2;
}
function formatarCPF(d) { return d.slice(0,3) + '.' + d.slice(3,6) + '.' + d.slice(6,9) + '-' + d.slice(9); }
function digitoCNPJ(n) {
  const pesos = n.length === 12 ? [5,4,3,2,9,8,7,6,5,4,3,2] : [6,5,4,3,2,9,8,7,6,5,4,3,2];
  let soma = 0;
  for (let i = 0; i < n.length; i++) soma += Number(n[i]) * pesos[i];
  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}
function cnpjValido(cnpj) {
  const d = String(cnpj || '').replace(/\D/g, '');
  if (d.length !== 14 || /^(\d)\1{13}$/.test(d)) return false;
  return digitoCNPJ(d.slice(0, 12)) === Number(d[12]) && digitoCNPJ(d.slice(0, 13)) === Number(d[13]);
}
function gerarCNPJ() {
  let base = '';
  for (let i = 0; i < 8; i++) base += Math.floor(Math.random() * 10);
  base += '0001';
  const d1 = digitoCNPJ(base);
  const d2 = digitoCNPJ(base + d1);
  return base + d1 + d2;
}
function formatarCNPJ(d) { return d.slice(0,2) + '.' + d.slice(2,5) + '.' + d.slice(5,8) + '/' + d.slice(8,12) + '-' + d.slice(12); }

module.exports = { name: 'gerarcnpj', aliases: ['geradorcnpj'], description: 'Gera um CNPJ valido (ficticio, pra teste)',
 async run(sock, msg, args) {
  const qtd = Math.min(10, Math.max(1, parseInt(args[0]) || 1));
  const lista = [];
  for (let i = 0; i < qtd; i++) lista.push('🏢 ' + formatarCNPJ(gerarCNPJ()));
  await responder(sock, msg.key.remoteJid, msg, '🏢 *CNPJ GERADO* (fictício, só pra teste)\n━━━━━━━━━━━━━━━\n' + lista.join('\n') + '\n━━━━━━━━━━━━━━━\n⚠️ Número inventado pelo bot, não é de empresa real. Use só pra testar sistema.');
 } };
