// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Foto do menu principal (estilo bot caprichado): o dono marca uma
// foto com $ftmenu e ela fica salva em database/menu_foto.jpg
// (runtime, fora do zip). Com foto definida, o $menu manda a foto
// primeiro e o menu clicável logo depois. Sem foto, menu normal.
const fs=require('fs');
const path=require('path');
const caminho=path.join(__dirname,'../database/menu_foto.jpg');
const config=require('../config');
function temFoto(){ try{ return fs.existsSync(caminho)&&fs.statSync(caminho).size>0; }catch(e){ return false; } }
function salvar(buf){
  fs.mkdirSync(path.dirname(caminho),{recursive:true});
  fs.writeFileSync(caminho,buf);
}
function remover(){ try{ fs.unlinkSync(caminho); }catch(e){} }
// Manda a foto do menu se tiver. Nunca lança erro: se falhar, o
// menu segue sozinho (o $menu nunca quebra por causa da foto).
async function enviarFotoMenu(sock,msg){
  if(!temFoto()) return false;
  try{
    await sock.sendMessage(msg.key.remoteJid,{image:fs.readFileSync(caminho),caption:'☠️ '+config.botName},{quoted:msg});
    return true;
  }catch(e){ return false; }
}
module.exports={caminho,temFoto,salvar,remover,enviarFotoMenu};
