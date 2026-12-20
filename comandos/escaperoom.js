// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="escaperoom";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"escaperoom",aliases:[],description:"Escape room em texto: fuja fazendo escolhas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const CENAS=[
   {texto:'Você acorda numa sala trancada. Tem uma *porta de ferro*, uma *janela alta* e uma *gaveta* na mesa.',opcoes:['Forçar a porta','Subir até a janela','Abrir a gaveta'],certa:2,erro:'Não funcionou... a sala continua trancada. Tenta outra coisa!'},
   {texto:'Na gaveta tinha uma *chave enferrujada* e um bilhete: "o relógio marca a saída". Na parede, um relógio parado nas 3h.',opcoes:['Usar a chave na porta','Girar os ponteiros para 12h','Quebrar o relógio'],certa:1,erro:'Nada acontece. O bilhete era a pista...'},
   {texto:'Ao girar os ponteiros, um compartimento abre com uma *lanterna* e um corredor escuro aparece atrás da estante.',opcoes:['Entrar no corredor com a lanterna','Voltar pra cama','Gritar por ajuda'],certa:0,erro:'Você perde tempo precioso. O corredor é o caminho!'},
   {texto:'No corredor, três portas: *vermelha*, *azul* e *verde*. Um desenho no chão mostra uma folha.',opcoes:['Porta vermelha','Porta azul','Porta verde'],certa:2,erro:'Porta falsa! Você volta pro corredor.'},
   {texto:'Atrás da porta verde, uma escada sobe até uma tampa de metal com um código de 3 dígitos. Na parede: "quantas letras tem ESCAPE?"',opcoes:['Código 123','Código 600','Código 777'],certa:1,erro:'Código errado, a tampa nem mexe.'}];
  let e=estado(chat); const n=parseInt(args[0]);
  if(!e||norm(args[0]||'')==='novo'){ e={cena:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🔐 *ESCAPE ROOM*\n'+CENAS[0].texto+'\n'+CENAS[0].opcoes.map((o,i)=>(i+1)+'. '+o).join('\n')+'\nEscolha: $escaperoom <número>'); return; }
  const cena=CENAS[e.cena];
  if(!(n>=1&&n<=3)){ await responder(sock,chat,msg,'🔐 '+cena.texto+'\n'+cena.opcoes.map((o,i)=>(i+1)+'. '+o).join('\n')); return; }
  if(n-1!==cena.certa){ await responder(sock,chat,msg,'😬 '+cena.erro); return; }
  e.cena++;
  if(e.cena>=CENAS.length){ salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *VOCÊ ESCAPOU!* A tampa abre e o sol bate no rosto. Parabéns, '+nomeDe(msg)+'!'); return; }
  salvar(chat,e); const prox=CENAS[e.cena];
  await responder(sock,chat,msg,'✅ Boa escolha!\n\n'+prox.texto+'\n'+prox.opcoes.map((o,i)=>(i+1)+'. '+o).join('\n'));

 }};
