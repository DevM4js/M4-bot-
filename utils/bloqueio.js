// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Grupo bloqueado pelo dono (database/grupos-bloqueados.json):
// o bot ignora tudo naquele grupo, so o dono consegue usar
// (pra poder desbloquear depois). Comandos $bloqueargrupo e
// $desbloqueargrupo, so dono, usados dentro do grupo.
const db = require('./db');
function bloqueado(jid){
  const d=db.read('grupos-bloqueados.json',{});
  return !!(d&&d[jid]);
}
function bloquear(jid){
  const d=db.read('grupos-bloqueados.json',{});
  d[jid]=true;
  db.write('grupos-bloqueados.json',d);
}
function desbloquear(jid){
  const d=db.read('grupos-bloqueados.json',{});
  const tinha=!!d[jid];
  delete d[jid];
  db.write('grupos-bloqueados.json',d);
  return tinha;
}
module.exports={bloqueado,bloquear,desbloquear};
