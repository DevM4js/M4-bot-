// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="desafiosemana";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"desafiosemana",aliases:[],description:"Desafio do dia com check-in do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const DESAFIOS=['Beber 2 litros de água hoje','Fazer 20 flexões (ou o que conseguir)','Ficar 1 hora sem rede social','Elogiar 3 pessoas hoje','Arrumar uma gaveta bagunçada','Caminhar 15 minutos','Ler 10 páginas de um livro','Não reclamar de nada hoje','Mandar mensagem pra um amigo antigo','Dormir antes das 23h'];
  const hoje=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo'}).format(new Date());
  const indice=[...hoje].reduce((a,c)=>a+c.charCodeAt(0),0)%DESAFIOS.length;
  let e=estado(chat)||{dia:'',feitos:[]};
  if(e.dia!==hoje){ e={dia:hoje,feitos:[]}; }
  const arg=norm(args[0]||'');
  if(arg==='feito'){ if(e.feitos.includes(quem(msg))){await responder(sock,chat,msg,'Você já fez o desafio de hoje, '+nomeDe(msg)+'! 🏆');return;}
    e.feitos.push(quem(msg)); salvar(chat,e);
    await responder(sock,chat,msg,'✅ *'+nomeDe(msg)+' completou o desafio de hoje!* ('+e.feitos.length+' pessoa(s) já fizeram)'); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'🎯 *DESAFIO DO DIA*\n'+DESAFIOS[indice]+'\n\nFez? Marca aqui: $desafiosemana feito ('+e.feitos.length+' já fizeram hoje)');

 }};
