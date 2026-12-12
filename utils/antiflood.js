// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-flood de grupo: se um nao-ADM mandar mais de 5 mensagens
// em 10 segundos, o bot avisa no grupo e ignora os comandos dele
// por 60 segundos (nao apaga mensagem, so trava os comandos).
// Liga/desliga por grupo com $antiflood on/off (so ADM ou dono).
// O liga/desliga fica em database/antiflood.json; a contagem das
// mensagens fica so na memoria (zera quando o bot reinicia).
const db = require('./db');
const LIMITE=5;       // mais de 5 mensagens...
const JANELA=10000;   // ...em 10 segundos = flood
const TRAVA=60000;    // comandos travados por 60 segundos
function ligado(jid){
  const d=db.read('antiflood.json',{});
  return !!(d&&d[jid]);
}
function setLigado(jid,on){
  const d=db.read('antiflood.json',{});
  if(on) d[jid]=true; else delete d[jid];
  db.write('antiflood.json',d);
}
const estado=new Map(); // "jid|participante" -> {tempos:[], travadoAte:0}
function registrar(jid,participante,agora){
  agora=agora||Date.now();
  const chave=jid+'|'+participante;
  let e=estado.get(chave);
  if(!e){ e={tempos:[],travadoAte:0}; estado.set(chave,e); }
  if(agora<e.travadoAte) return {flood:false,travado:true};
  e.tempos=e.tempos.filter(t=>agora-t<JANELA);
  e.tempos.push(agora);
  if(e.tempos.length>LIMITE){
    e.travadoAte=agora+TRAVA;
    e.tempos=[];
    return {flood:true,travado:true};
  }
  return {flood:false,travado:false};
}
function travado(jid,participante,agora){
  const e=estado.get(jid+'|'+participante);
  return !!(e&&(agora||Date.now())<e.travadoAte);
}
function _limpar(){ estado.clear(); }
module.exports={ligado,setLigado,registrar,travado,_limpar,LIMITE,JANELA,TRAVA};
