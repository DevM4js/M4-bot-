// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Conversa automatica do bot (resposta inteligente quando alguem
// cita ou menciona o bot sem usar comando).
// - Padrao: DESLIGADA (pedido do dono): o bot so responde comandos;
//   quem quiser a conversa de volta usa $conversa on.
// - $conversa on/off num grupo (ADM ou dono): vale so pra aquele grupo.
// - $conversa on/off no PV do dono: vale GLOBAL (todos os grupos e PVs).
//   Desligar no PV limpa os ajustes dos grupos: desliga em todo lugar.
//   Ligar no PV mantem desligado o grupo que desligou por conta propria.
// Estado em database/conversa.json (runtime, fora do zip):
//   { global: true|false, grupos: { '<grupo>@g.us': true|false } }
// Sem o arquivo (instalacao/atualizacao nova): global desligado.
const db = require('./db');
const ARQUIVO = 'conversa.json';

function ler() {
  const d = db.read(ARQUIVO, {}) || {};
  return {
    global: d.global === true,
    grupos: (d.grupos && typeof d.grupos === 'object') ? d.grupos : {},
  };
}
function salvar(d) { db.write(ARQUIVO, d); }

// A conversa automatica esta ligada neste chat?
// Ajuste proprio do grupo manda; sem ajuste, vale o global.
function ligada(jid) {
  const d = ler();
  if (jid && jid.endsWith('@g.us') && Object.prototype.hasOwnProperty.call(d.grupos, jid)) {
    return !!d.grupos[jid];
  }
  return d.global;
}
function globalLigada() { return ler().global; }
// Ajuste proprio do grupo: true, false ou null (sem ajuste).
function ajusteGrupo(jid) {
  const d = ler();
  return Object.prototype.hasOwnProperty.call(d.grupos, jid) ? !!d.grupos[jid] : null;
}
function setGlobal(v) {
  const d = ler();
  d.global = !!v;
  if (!d.global) d.grupos = {}; // desligar no PV desliga em todo lugar
  salvar(d);
  return d.global;
}
function setGrupo(jid, v) {
  const d = ler();
  d.grupos[jid] = !!v;
  salvar(d);
  return d.grupos[jid];
}
module.exports = { ligada, globalLigada, ajusteGrupo, setGlobal, setGrupo };
