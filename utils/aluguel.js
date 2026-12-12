// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Aluguel do bot por grupo: cada grupo tem uma data de vencimento
// (database/aluguel.json). Sistema LIGADO por padrao: grupo sem
// aluguel ativo (vencido ou nunca teve) nao executa comando, so
// recebe o aviso pra falar com o dono. Excecoes: comandos do dono
// e o $aluguel. PV nao tem aluguel, e a moderacao (anti-link,
// anti-flood, grupo bloqueado) continua valendo sem aluguel.
// Comandos: $addaluguel <dias> e $delaluguel (so dono, no grupo),
// $aluguel (status, qualquer um), $aluguel on/off (so dono).
const db = require('./db');
const config = require('../config');
const vida = require('./vida');
function ler(){
  const d=db.read('aluguel.json',null);
  if(!d||typeof d!=='object'||Array.isArray(d)) return {sistema:true,grupos:{}};
  if(!d.grupos||typeof d.grupos!=='object') d.grupos={};
  if(d.sistema===undefined) d.sistema=true;
  return d;
}
function salvar(d){ db.write('aluguel.json',d); }
function sistemaLigado(){ return ler().sistema!==false; }
function setSistema(on){ const d=ler(); d.sistema=!!on; salvar(d); }
function vencimento(jid){
  const v=ler().grupos[jid];
  const t=v?Date.parse(v):NaN;
  return isNaN(t)?null:t;
}
function ativo(jid){
  const v=vencimento(jid);
  return !!(v&&v>Date.now());
}
function diasRestantes(jid){
  const v=vencimento(jid);
  if(!v) return 0;
  return Math.max(0,Math.ceil((v-Date.now())/86400000));
}
// Soma dias: se o aluguel ainda esta ativo, estende a partir do
// vencimento atual; se venceu ou nunca teve, comeca de hoje.
function adicionar(jid,dias){
  const d=ler();
  const atual=d.grupos[jid]?Date.parse(d.grupos[jid]):NaN;
  const base=(!isNaN(atual)&&atual>Date.now())?atual:Date.now();
  const novo=base+dias*86400000;
  d.grupos[jid]=new Date(novo).toISOString();
  salvar(d);
  return novo;
}
function remover(jid){
  const d=ler();
  const tinha=!!d.grupos[jid];
  delete d.grupos[jid];
  salvar(d);
  return tinha;
}
function formatarData(t){ return new Date(t).toLocaleDateString('pt-BR'); }
function avisoSemAluguel(){
  const num=(config.ownerNumber||'').replace(/[^0-9]/g,'');
  let texto=`🔒 Esse grupo está sem aluguel ativo, então os comandos estão pausados por aqui.\n${vida.SEP}\nFala com o dono ${config.author} (M4) pra liberar o bot no grupo.`;
  if(num) texto+=`\n👑 wa.me/${num}`;
  return texto;
}
module.exports={sistemaLigado,setSistema,vencimento,ativo,diasRestantes,adicionar,remover,formatarData,avisoSemAluguel};
