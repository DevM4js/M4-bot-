// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"listacompras",aliases:["compras"],description:"Monta lista de compras organizada por categoria",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 const texto=args.join(' ');
 if(!texto){ await responder(sock,jid,msg,`🛒 *LISTA DE COMPRAS*\n━━━━━━━━━━━━━━━\n📌 Manda os itens separados por vírgula que eu organizo por setor do mercado:\n\n$listacompras arroz, feijão, leite, frango, banana, sabão, papel higiênico, café`); return; }
 const cats={'🥬 Hortifruti':['banana','maçã','maca','laranja','tomate','cebola','alho','batata','cenoura','alface','limão','limao','abacate','mamão','mamao','uva','morango','cheiro','coentro','pimentão','pimentao','abóbora','abobora','mandioca','aipim'],
 '🥩 Carnes e frios':['frango','carne','bife','linguiça','linguica','salsicha','presunto','bacon','peixe','camarão','camarao','costela','picanha','alcatra','patinho','moída','moida','pernil','asa','coxa'],
 '🥛 Laticínios e ovos':['leite','queijo','iogurte','manteiga','requeijão','requeijao','ovo','ovos','creme de leite','nata','mussarela','muçarela'],
 '🍞 Padaria':['pão','pao','bolo','biscoito','bolacha','torrada','croissant'],
 '🧂 Mercearia':['arroz','feijão','feijao','macarrão','macarrao','farinha','açúcar','acucar','sal','óleo','oleo','azeite','café','cafe','molho','extrato','milho','ervilha','atum','sardinha','aveia','granola','mel','vinagre','tempero','fubá','fuba','cuscuz','tapioca'],
 '🥤 Bebidas':['refrigerante','refri','suco','água','agua','cerveja','vinho','energético','energetico','chá','cha','coca','guaraná','guarana'],
 '🧼 Limpeza':['sabão','sabao','detergente','amaciante','desinfetante','água sanitária','sanitária','esponja','vassoura','saco de lixo','álcool','alcool','limpa','multiuso'],
 '🧴 Higiene pessoal':['shampoo','condicionador','sabonete','creme dental','pasta de dente','escova','papel higiênico','higiênico','desodorante','absorvente','fralda','barbeador','fio dental']};
 const itens=texto.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean);
 const grupos={}; const outros=[];
 for(const it of itens){ const low=it.toLowerCase(); let achou=null;
  for(const [cat,palavras] of Object.entries(cats)){ if(palavras.some(p=>low.includes(p))){ achou=cat; break; } }
  if(achou){ (grupos[achou]=grupos[achou]||[]).push(it); } else outros.push(it); }
 let out=`🛒 *LISTA DE COMPRAS* (${itens.length} ${itens.length===1?'item':'itens'})\n━━━━━━━━━━━━━━━`;
 for(const cat of Object.keys(cats)){ if(grupos[cat]) out+=`\n\n${cat}\n`+grupos[cat].map(i=>'☐ '+i).join('\n'); }
 if(outros.length) out+=`\n\n📦 Outros\n`+outros.map(i=>'☐ '+i).join('\n');
 out+=`\n\n💡 Dica: compra nessa ordem (hortifruti → limpeza) e deixa os congelados por último pra não descongelar no carrinho!`;
 await responder(sock,jid,msg,out);
 } };
