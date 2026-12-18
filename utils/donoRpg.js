// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Ajuda pros comandos de dono que mexem em nível/dinheiro
// ($darnivelrpg, $addnivel/$darnivel, $adddinheiro/$dar,
// $tirarnivel, $tirardinheiro): acha o alvo e o valor, e resolve
// os IDs (LID + telefone) da pessoa pra cair na conta certa.
// Com marcação ou resposta, o alvo é a pessoa marcada/respondida
// (igual sempre foi). SEM marcar ninguém, o alvo é quem mandou o
// comando (o próprio dono): $darnivelrpg 50 dá 50 níveis RPG pra
// ele mesmo, $dar 1000 credita ele mesmo, e assim por diante.
const prem = require('./premium');
const { normalizarJid, idDoRemetente, idsDoRemetente, expandirIds, mesmoUsuario } = require('./identidade');

function contexto(msg){
  const m=(msg&&msg.message)||{};
  return (m.extendedTextMessage&&m.extendedTextMessage.contextInfo)
      || (m.imageMessage&&m.imageMessage.contextInfo)
      || (m.videoMessage&&m.videoMessage.contextInfo)
      || {};
}
// IDs de quem mandou o comando, expandidos LID<->telefone: os da
// mensagem (idsDoRemetente/expandirIds) + os dos participantes do
// grupo (idsDaPessoa), pra cair na conta certa mesmo se a conta
// foi criada no outro formato. Vale fromMe (número do bot: o
// remetente é o sock.user.id, nunca o chat) e PV (remoteJid é a
// própria pessoa). Em fromMe o remoteJidAlt é do OUTRO lado do
// chat, então ele fica fora pra não creditar a pessoa errada.
async function idsDeQuemMandou(sock,msg){
  const eu=idDoRemetente(msg,sock);
  if(!eu) return {eu:null, ids:[]};
  let base;
  if(msg&&msg.key&&msg.key.fromMe){
    base=[eu, normalizarJid(msg.key.participant), normalizarJid(msg.key.participantAlt)].filter(Boolean);
  }else{
    base=idsDoRemetente(msg,sock);
  }
  const ids=new Set(expandirIds(base));
  try{
    for(const id of await prem.idsDaPessoa(sock,msg.key.remoteJid,eu)) ids.add(id);
  }catch(e){ /* sem metadata do grupo: valem os IDs da mensagem */ }
  return {eu, ids:expandirIds([...ids])};
}
async function alvoEValor(sock,msg,args){
  const ctx=contexto(msg);
  const alvo=(ctx.mentionedJid||[])[0]||ctx.participant||null;
  const valor=parseValor(args,alvo);
  if(!Number.isFinite(valor)||valor<=0) return {erro:'valor'};
  if(alvo){
    const ids=await prem.idsDaPessoa(sock,msg.key.remoteJid,alvo);
    const lista=ids.length?ids:[alvo];
    // Marcar/responder a si mesmo também é "pra você mesmo" no texto.
    const {ids:meus}=await idsDeQuemMandou(sock,msg);
    return {alvo:normalizarJid(alvo)||alvo, ids:lista, valor, proprio:mesmoUsuario(lista,meus)};
  }
  // Sem marcação nem resposta: aplica em quem mandou o comando.
  const {eu,ids}=await idsDeQuemMandou(sock,msg);
  if(!eu||!ids.length) return {erro:'alvo'};
  return {alvo:eu, ids, valor, proprio:true};
}
// ID onde o XP da pessoa realmente mora: o que já tem XP salvo;
// sem nenhum, o telefone; sem telefone, o primeiro ID.
function idDoXP(ids){
  const nv=require('./nivel');
  let melhor=null, melhorXp=-1;
  for(const id of ids||[]){
    const n=nv.get(id);
    if(n.xp>melhorXp){ melhorXp=n.xp; melhor=id; }
  }
  if(melhorXp>0) return melhor;
  return (ids||[]).find(x=>String(x).endsWith('@s.whatsapp.net'))||(ids||[])[0];
}
// Valor SEM LIMITE: aceita 1000000, 1.000.000, 1kk, 1m, 2,5kk, 1b.
// Ignora o token da marcacao (@numero da pessoa) pra nao confundir.
function parseValor(args,alvo){
  const digitosAlvo=String(alvo||'').replace(/[^0-9]/g,'');
  const tokens=(args||[]).map(a=>String(a).trim().toLowerCase()).filter(Boolean);
  for(let i=tokens.length-1;i>=0;i--){
    const t=tokens[i].replace(/^@+/,'');
    if(!/[0-9]/.test(t)) continue;
    if(t.replace(/[^0-9]/g,'')===digitosAlvo && !/[kmb]$/.test(t)) continue;
    const m=t.match(/^(\d+(?:[.,]\d+)*)(kk|k|m|b|bi)?$/);
    if(!m) continue;
    let base=m[1];
    const mult={k:1e3,kk:1e6,m:1e6,b:1e9,bi:1e9}[m[2]]||1;
    let num;
    if(mult>1) num=parseFloat(base.replace(/\.(?=\d{3}\b)/g,'').replace(',','.'));
    else num=parseInt(base.replace(/[.,]/g,''),10);
    const valor=Math.floor(num*mult);
    if(Number.isFinite(valor)&&valor>0) return valor;
  }
  return NaN;
}
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
module.exports={alvoEValor,idDoXP,parseValor,fmt};
