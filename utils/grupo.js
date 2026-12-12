// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Helpers de grupo e dono, usados pela moderacao (anti-link,
// anti-flood), pelo bloqueio de grupo e pelo aluguel.
// - ehDono: mensagem do proprio numero do bot (fromMe, e o dono
//   usando o bot do proprio numero), numero do dono do .env
//   (OWNER_NUMBER) ou numero adicionado com $adddono.
// - ehAdmin / botEhAdmin: olham os participantes do grupo.
//   O groupMetadata fica em cache por 30s para nao chamar toda hora.
const config = require('../config');
const db = require('./db');
const { idDoRemetente, mesmoNumeroDigitos } = require('./identidade');
const { isPremium, isVipGp } = require('./premium');
const vida = require('./vida');
function digitos(s){ return (s||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,''); }
let ownersCache=null, ownersAt=0;
function donosExtras(){
  if(ownersCache && Date.now()-ownersAt<10000) return ownersCache;
  try{
    const c=db.read('config.json',{});
    ownersCache=((c&&c.owners)||[]).map(digitos).filter(Boolean);
  }catch(e){ ownersCache=[]; }
  ownersAt=Date.now();
  return ownersCache;
}
// Numero valido do .env: placeholder com letra (55xxxxxxxxxxx) ou
// curto demais = nao configurado, ignorado sem quebrar nada — assim
// qualquer pessoa conecta o bot com o .env dela e nada trava.
// Curto (so DDD+numero) completa o DDI 55.
function numeroValido(bruto){
  const t=String(bruto||'').trim();
  if(!t||/[a-zA-Z]/.test(t)) return '';
  const d=t.replace(/[^0-9]/g,'');
  if(d.length===10||d.length===11) return '55'+d;
  if(d.length>=12&&d.length<=15) return d;
  return '';
}
// Mesmo numero tolerando DDI 55 presente num lado e ausente no outro.
function mesmoNumero(a,b){
  const x=numeroValido(a), y=numeroValido(b);
  if(!x||!y) return false;
  // Tolera com/sem DDI 55 e com/sem nono digito (chave canonica).
  return mesmoNumeroDigitos(x,y);
}
// Dono de verdade: mensagem do proprio numero do bot (fromMe), OU
// numero do dono do .env (OWNER_NUMBER), OU numero do bot do .env
// (BOT_NUMBER), OU numero adicionado com $adddono. Os dois numeros
// do .env destrancam comando de dono E comando VIP, sempre.
function ehDono(msg,sock){
  if(!msg||!msg.key) return false;
  if(msg.key.fromMe) return true;
  const sender=digitos(idDoRemetente(msg,sock));
  if(!sender) return false;
  if(mesmoNumero(sender,config.ownerNumber)) return true;
  if(mesmoNumero(sender,config.botNumber)) return true;
  return donosExtras().some(d=>mesmoNumero(sender,d));
}
// SOMENTE os dois numeros do .env (dono pessoal + numero do bot).
// $adddono NAO entra aqui: a patente especial e so desses dois.
function ehDonoEnv(sock,msg){
  if(!msg||!msg.key) return false;
  const sender=digitos(idDoRemetente(msg,sock));
  if(!sender) return false;
  return mesmoNumero(sender,config.ownerNumber)||mesmoNumero(sender,config.botNumber);
}
// Patente exclusiva do dono: nivel maximo, so exibicao.
function patenteDono(sock,msg){
  return ehDonoEnv(sock,msg)?{emoji:'🐐👑',nome:'DONO',level:777}:null;
}
// $destravar18: dono pode liberar o menu +18 pra geral (on) ou
// voltar a ser so VIP (off, padrao). Estado em database/ runtime.
function dezoitoLiberado(){
  try{ return !!(db.read('destravar18.json',{liberado:false})||{}).liberado; }catch(e){ return false; }
}
function setDezoitoLiberado(v){ db.write('destravar18.json',{liberado:!!v}); }
// VIP de verdade: premium OU dono (pelos dois numeros do .env).
// Dono nunca fica barrado em comando VIP do proprio bot.
function ehVip(sock,msg){
  if(ehDono(msg,sock)) return true;
  const id=idDoRemetente(msg,sock);
  if(!id) return false;
  if(isPremium(id)) return true; // VIP BOT: todos os grupos e PV
  const chat=msg&&msg.key&&msg.key.remoteJid;
  // VIP GP: so vale dentro daquele grupo.
  return !!(chat&&chat.endsWith('@g.us')&&isVipGp(chat,id));
}
// Trava do menu +18 inteiro: retorna true (e manda o cadeado) se
// quem chamou NAO for VIP/dono. Sem midia e sem espera pro barrado.
async function travaVip18(sock,msg,nome){
  if(dezoitoLiberado()) return false;
  if(ehVip(sock,msg)) return false;
  const dono=numeroValido(config.ownerNumber);
  const contato=dono
    ? '\n\nQuer virar VIP? Fala com o dono: https://wa.me/'+dono
    : '\n\nQuer virar VIP? Fala com o dono do bot!';
  const p=config.prefix||'$';
  await sock.sendMessage(msg.key.remoteJid,{text:
    '🔒 Opa, esse comando é só pra VIP 👑\n'+vida.SEP+
    '\nO '+p+(nome||'menu18')+' é do menu +18, exclusivo de quem tem VIP no M4 BOT.'+contato
  },{quoted:msg});
  return true;
}
const metaCache=new Map();
async function metadata(sock,jid){
  const c=metaCache.get(jid);
  if(c && Date.now()-c.at<30000) return c.meta;
  let meta=null;
  try{ meta=await sock.groupMetadata(jid); }catch(e){ meta=null; }
  metaCache.set(jid,{meta,at:Date.now()});
  return meta;
}
function acharParticipante(meta,alvo){
  if(!meta||!Array.isArray(meta.participants)) return null;
  const d=digitos(alvo);
  // Com a migracao pra LID, o participante pode vir com id @lid e o
  // telefone em outro campo (phoneNumber/lid/participantAlt).
  return meta.participants.find(p=>p.id===alvo||digitos(p.id)===d||digitos(p.lid)===d||digitos(p.phoneNumber)===d||digitos(p.participantAlt)===d)||null;
}
async function ehAdmin(sock,jid,participanteJid){
  const meta=await metadata(sock,jid);
  const p=acharParticipante(meta,participanteJid);
  return !!(p&&p.admin);
}
async function botEhAdmin(sock,jid){
  const botId=sock&&sock.user&&sock.user.id;
  if(!botId) return false;
  return ehAdmin(sock,jid,botId);
}
// ADM do grupo OU dono do bot: trava padrao dos comandos de
// configuracao do grupo (bemvindo, saida, regras, ban...).
// Resolve quem mandou com idDoRemetente (LID/telefone) em vez de
// comparar o participant cru, que falhava e barrava ADM de verdade.
async function podeAdmin(sock,msg){
  if(ehDono(msg,sock)) return true;
  const jid=msg&&msg.key&&msg.key.remoteJid;
  if(!jid||!jid.endsWith('@g.us')) return false;
  const sender=idDoRemetente(msg,sock);
  if(!sender) return false;
  return ehAdmin(sock,jid,sender);
}
function limparCache(){ metaCache.clear(); ownersCache=null; ownersAt=0; }
module.exports={digitos,numeroValido,mesmoNumero,ehDono,ehDonoEnv,patenteDono,dezoitoLiberado,setDezoitoLiberado,ehVip,travaVip18,metadata,ehAdmin,botEhAdmin,podeAdmin,limparCache};
