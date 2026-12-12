// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Manda um aviso para o PV do dono (indicacoes de comando, relatos
// de bug...). Destino: OWNER_NUMBER do .env. Se estiver vazio, manda
// para o proprio numero do bot (PV com ele mesmo).
const config=require('../config');
function jidDono(sock){
  const num=(config.ownerNumber||'').replace(/[^0-9]/g,'');
  if(num) return num+'@s.whatsapp.net';
  const bot=(sock.user?.id||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'');
  return bot?bot+'@s.whatsapp.net':null;
}
async function avisarDono(sock,msg,titulo,texto){
  const destino=jidDono(sock);
  if(!destino) return false;
  const autor=(msg.key.participant||msg.key.remoteJid||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'');
  const onde=(msg.key.remoteJid||'').endsWith('@g.us')?'grupo':'PV';
  const corpo=`${titulo}\n\n👤 De: ${msg.pushName||'alguém'} (${autor})\n📍 Veio do: ${onde}\n\n${texto}`;
  await sock.sendMessage(destino,{text:corpo});
  return true;
}
module.exports={avisarDono,jidDono};
