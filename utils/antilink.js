// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-link de grupo. Modos por grupo (database/antilink.json):
// - off (padrao): desligado, link passa normal.
// - hard: apaga a mensagem E remove quem mandou link.
// - soft: so apaga a mensagem do link (nao remove ninguem).
// - grupo: so age em link de convite de grupo do WhatsApp
//   (chat.whatsapp.com): apaga + aviso. Outros links passam.
// ADM do grupo e dono do bot sao isentos. Se o bot nao for ADM,
// ele nao consegue apagar/remover: so manda o aviso.
// Quem muda o modo e o comando $antilink (so ADM ou dono).
const db = require('./db');
const grupo = require('./grupo');
const MODOS=['off','hard','soft','grupo'];
function getModo(jid){
  const d=db.read('antilink.json',{});
  const m=d&&d[jid];
  return MODOS.includes(m)?m:'off';
}
function setModo(jid,modo){
  const d=db.read('antilink.json',{});
  if(modo==='off') delete d[jid]; else d[jid]=modo;
  db.write('antilink.json',d);
}
// Link = endereco com http(s)://, com www., dominio conhecido de
// convite/encurtador, ou dominio comum seguido de caminho (/...).
const RE_LINK=/(https?:\/\/\S+|www\.\S+|\b(?:chat\.whatsapp\.com|wa\.me|t\.me|discord\.gg|discord\.com\/invite|bit\.ly|tinyurl\.com|is\.gd|cutt\.ly|rebrand\.ly|shorturl\.at|encurtador\.dev)\/\S*|\b[a-z0-9][a-z0-9-]*\.(?:com\.br|com|net|org|io|gg|me|ly|xyz|top|site|online|link|info|app|dev|tv|cc|club|live|vip|bet)\/\S+)/i;
const RE_GRUPO=/chat\.whatsapp\.com\//i;
function detectar(texto){
  const t=texto||'';
  return { link:RE_LINK.test(t), grupo:RE_GRUPO.test(t) };
}
// Roda em toda mensagem de grupo (hook do index.js).
// Devolve true se agiu (apagou/removeu/avisou): ai a mensagem
// nao continua para comando nenhum.
async function processar(sock,msg,body){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')||msg.key.fromMe) return false;
  const modo=getModo(jid);
  if(modo==='off') return false;
  const det=detectar(body);
  if(!det.link) return false;
  if(modo==='grupo'&&!det.grupo) return false;
  if(grupo.ehDono(msg)) return false;
  const sender=msg.key.participant||jid;
  if(await grupo.ehAdmin(sock,jid,sender)) return false;
  const botAdmin=await grupo.botEhAdmin(sock,jid);
  const num=grupo.digitos(sender);
  let apagou=false, removeu=false;
  if(botAdmin){
    try{ await sock.sendMessage(jid,{delete:msg.key}); apagou=true; }catch(e){}
    if(modo==='hard'){
      try{ await sock.groupParticipantsUpdate(jid,[sender],'remove'); removeu=true; }catch(e){}
    }
  }
  let texto;
  if(modo==='hard'){
    texto=removeu
      ? `🚫 @${num} foi removido do grupo: link proibido aqui! (anti-link hard)`
      : `🚫 @${num}, link proibido aqui! (anti-link hard)`+(botAdmin?'':'\n⚠️ Preciso ser ADM do grupo pra apagar a mensagem e remover quem manda link.');
  }else if(modo==='soft'){
    texto=apagou
      ? `🚫 @${num}, link proibido aqui! Apaguei sua mensagem. (anti-link soft)`
      : `🚫 @${num}, link proibido aqui! (anti-link soft)`+(botAdmin?'':'\n⚠️ Preciso ser ADM do grupo pra apagar a mensagem.');
  }else{
    texto=apagou
      ? `🚫 @${num}, link de convite de grupo proibido aqui! Apaguei sua mensagem. (anti-link grupo)`
      : `🚫 @${num}, link de convite de grupo proibido aqui! (anti-link grupo)`+(botAdmin?'':'\n⚠️ Preciso ser ADM do grupo pra apagar a mensagem.');
  }
  try{ await sock.sendMessage(jid,{text:texto,mentions:[sender]}); }catch(e){}
  return true;
}
module.exports={getModo,setModo,detectar,processar,MODOS};
