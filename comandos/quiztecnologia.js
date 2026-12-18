// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const DADOS=[["O que significa a sigla WWW?",["World Wide Web","Web World Wide","Wide Web World","World Web Window"],0,"É a rede mundial de páginas criada por Tim Berners-Lee."],["Quem fundou a Microsoft junto com Paul Allen?",["Steve Jobs","Bill Gates","Elon Musk","Jeff Bezos"],1,"Bill Gates e Paul Allen fundaram a Microsoft em 1975."],["Qual empresa criou o iPhone?",["Samsung","Google","Apple","Xiaomi"],2,"O primeiro iPhone foi lançado pela Apple em 2007."],["O que é o cérebro do computador, que processa as instruções?",["RAM","HD","CPU (processador)","Placa de vídeo"],2,"A CPU executa os cálculos e comandos dos programas."],["Qual linguagem é mais usada para criar páginas web interativas no navegador?",["Python","JavaScript","C++","PHP"],1,"JavaScript roda no navegador e dá interatividade às páginas."],["Quantos bits tem 1 byte?",["4","8","16","32"],1,"1 byte é formado por 8 bits."],["Qual rede social foi criada por Mark Zuckerberg?",["Twitter","Instagram","Facebook","TikTok"],2,"O Facebook foi lançado em 2004, na universidade Harvard."],["O que significa Wi-Fi?",["Wireless Fidelity","Wide Fidelity","Wireless Finder","Web Fidelity"],0,"É a tecnologia de rede sem fio mais usada no mundo."],["Qual sistema operacional é usado nos celulares da Samsung e Xiaomi?",["iOS","Android","Windows","Linux"],1,"O Android, do Google, é o sistema móvel mais usado do mundo."],["Quem criou a Apple junto com Steve Wozniak?",["Bill Gates","Steve Jobs","Larry Page","Mark Zuckerberg"],1,"Steve Jobs e Wozniak fundaram a Apple em 1976."],["Qual tecla apaga o caractere à esquerda do cursor?",["Delete","Enter","Backspace","Shift"],2,"O Backspace apaga para trás; o Delete apaga para frente."],["O que é um vírus de computador?",["Um defeito de fábrica","Um programa malicioso que se espalha","Um tipo de antivírus","Uma peça do PC"],1,"Vírus são programas feitos para infectar e prejudicar sistemas."]];
const TITULO="QUIZ TECNOLOGIA";
const EMOJI="💻";
const COMANDO="quiztecnologia";
const estado=new Map();
module.exports={name:'quiztecnologia',aliases:[],description:"Quiz de tecnologia e informática",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,SEP='━━━━━━━━━━━━━━━';
 const letra=(args[0]||'').toUpperCase();
 if(['A','B','C','D'].includes(letra)&&estado.has(jid)){
  const q=estado.get(jid);estado.delete(jid);
  const certa='ABCD'[q[2]],nome=msg.pushName||'jogador(a)';
  if(letra===certa)return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n✅ *ACERTOU, '+nome+'!*\n\n❓ '+q[0]+'\n🎯 Resposta: *'+certa+') '+q[1][q[2]]+'*\n💡 '+q[3]+'\n\n▶️ Jogue de novo: $'+COMANDO);
  return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n❌ *Errou, '+nome+'!* Você marcou *'+letra+'*.\n\n❓ '+q[0]+'\n🎯 Certa: *'+certa+') '+q[1][q[2]]+'*\n💡 '+q[3]+'\n\n▶️ Tente outra: $'+COMANDO);
 }
 let q;do{q=DADOS[Math.floor(Math.random()*DADOS.length)];}while(estado.get(jid)===q);
 estado.set(jid,q);
 return responder(sock,jid,msg,EMOJI+' *'+TITULO+'*\n'+SEP+'\n❓ '+q[0]+'\n\n🅰️ '+q[1][0]+'\n🅱️ '+q[1][1]+'\n©️ '+q[1][2]+'\n🇩 '+q[1][3]+'\n'+SEP+'\n👉 Responda: *$'+COMANDO+' a* (ou b, c, d)');
} };
