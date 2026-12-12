// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Missões diárias do RPG: progresso real conforme a pessoa joga,
// recompensa em moedas + XP RPG, reset todo dia (fuso de SP).
const MISSOES = [
  { id: 'minerar', emoji: '⛏️', texto: 'Minerar 10 pedras/minérios', alvo: 10, moedas: 200, xp: 30, comando: '$minerar' },
  { id: 'pescar', emoji: '🎣', texto: 'Pescar 5 peixes', alvo: 5, moedas: 150, xp: 25, comando: '$pescar' },
  { id: 'colher', emoji: '🌿', texto: 'Colher 8 plantas/ervas', alvo: 8, moedas: 150, xp: 25, comando: '$colher' },
  { id: 'trabalhar', emoji: '💼', texto: 'Trabalhar 3 vezes', alvo: 3, moedas: 120, xp: 20, comando: '$trabalhar' },
  { id: 'boss', emoji: '👹', texto: 'Vencer 2 chefões', alvo: 2, moedas: 400, xp: 60, comando: '$boss' },
  { id: 'roubar', emoji: '🦹', texto: 'Tentar roubar 1 vez', alvo: 1, moedas: 100, xp: 15, comando: '$roubar @pessoa' },
];
function hojeSP() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
}
// Garante a estrutura do dia (migra o formato antigo de booleanos).
function garantir(u) {
  const hoje = hojeSP();
  if (!u.missoes || u.missoes.data !== hoje || !u.missoes.prog) {
    u.missoes = { data: hoje, prog: {}, resgatadas: {} };
  }
  return u.missoes;
}
// Registra progresso no objeto da conta (quem chama salva depois).
function registrar(u, tipo, qtd) {
  if (!u) return;
  const m = garantir(u);
  m.prog[tipo] = Math.min((m.prog[tipo] || 0) + (qtd || 1), 9999);
}
function estado(u) {
  const m = garantir(u);
  return MISSOES.map(missao => ({
    ...missao,
    progresso: Math.min(m.prog[missao.id] || 0, missao.alvo),
    completa: (m.prog[missao.id] || 0) >= missao.alvo,
    resgatada: !!m.resgatadas[missao.id],
  }));
}
// Tempo restante exato de cooldown: "3min 31s" / "45s" / "1h 02min".
function tempoRestante(ms) {
  const segTotal = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(segTotal / 3600);
  const min = Math.floor((segTotal % 3600) / 60);
  const seg = segTotal % 60;
  if (h > 0) return `${h}h ${String(min).padStart(2, '0')}min`;
  if (min > 0) return `${min}min ${String(seg).padStart(2, '0')}s`;
  return `${seg}s`;
}
module.exports = { MISSOES, garantir, registrar, estado, tempoRestante, hojeSP };
