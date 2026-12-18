// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const MASC=['Miguel','Arthur','Gael','Heitor','Theo','Davi','Bernardo','Gabriel','Ravi','Noah','Samuel','Pedro','Anthony','Isaac','Benício','Benjamin','Matheus','Lucas','Joaquim','Nicolas','Lucca','Lorenzo','Henrique','João Miguel','Rafael','Gustavo','Felipe','Enzo','Vinícius','Caio'];
const FEM=['Helena','Alice','Laura','Maria Alice','Sophia','Manuela','Maitê','Liz','Cecília','Isabella','Antonella','Eloá','Ayla','Maria Clara','Valentina','Heloísa','Maria Júlia','Lorena','Lívia','Giovanna','Beatriz','Mariana','Larissa','Camila','Fernanda','Juliana','Amanda','Gabriela','Rafaela','Yasmin'];
const SOB=['Silva','Santos','Oliveira','Souza','Pereira','Costa','Rodrigues','Almeida','Nascimento','Lima','Araújo','Fernandes','Carvalho','Gomes','Martins','Rocha','Ribeiro','Alves','Monteiro','Mendes','Barros','Freitas','Barbosa','Pinto','Cavalcanti','Cardoso','Teixeira','Moreira','Correia','Ferreira'];
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
module.exports={name:'geradornome',aliases:[],description:'Gera nomes brasileiros completos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const tipo=(args[0]||'').toLowerCase();
  let qtd=parseInt(args[1]||args[0])||5; qtd=Math.min(20,Math.max(1,qtd));
  const usados=new Set(); const nomes=[];
  while(nomes.length<qtd){ const fem=tipo==='fem'||tipo==='feminino'||tipo==='menina'?true:tipo==='masc'||tipo==='masculino'||tipo==='menino'?false:Math.random()<0.5;
   const nome=sorteia(fem?FEM:MASC)+' '+sorteia(SOB)+(Math.random()<0.5?' '+sorteia(SOB):'');
   if(!usados.has(nome)){ usados.add(nome); nomes.push((fem?'👧 ':'👦 ')+nome); } }
  await responder(sock,jid,msg,'🧑 *GERADOR DE NOMES*\n━━━━━━━━━━━━━━━\n'+nomes.join('\n')+'\n\n💡 $geradornome masc 10 • $geradornome fem 10'); } };
