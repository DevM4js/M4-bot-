// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const SEP = '━━━━━━━━━━━━━━━';
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function tempoTxt(ms){ const s=Math.ceil(ms/1000); const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),ss=s%60;
 if(d>0) return d+'d '+h+'h'; if(h>0) return h+'h '+m+'min'; if(m>0) return m+'min '+ss+'s'; return ss+'s'; }
async function semConta(sock,msg){ await responder(sock,msg.key.remoteJid,msg,'⚔️ *SEM CONTA AINDA*\n'+SEP+'\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! 😄'); }
function cdFalta(u,chave,ms){ if(!u.cooldowns||typeof u.cooldowns!=='object') u.cooldowns={}; const falta=ms-(Date.now()-(u.cooldowns[chave]||0)); return falta>0?falta:0; }
function cdMarca(u,chave){ if(!u.cooldowns||typeof u.cooldowns!=='object') u.cooldowns={}; u.cooldowns[chave]=Date.now(); }
function reg(u,txt){ if(!Array.isArray(u.extrato)) u.extrato=[]; u.extrato.unshift({data:new Date().toLocaleDateString('pt-BR'),txt:txt}); u.extrato=u.extrato.slice(0,30); }
function multiplicadorDoDia(){ const hoje=new Date(); const semente=hoje.getFullYear()*10000+(hoje.getMonth()+1)*100+hoje.getDate(); const x=Math.sin(semente)*10000; return 0.8+(x-Math.floor(x))*0.7; }
module.exports={name:'feira',aliases:['feirinha'],description:'Feira do reino: preços mudam todo dia! $feira vender <item>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const mult=multiplicadorDoDia();
  const pct=Math.round((mult-1)*100);
  if((args[0]||'').toLowerCase()==='vender'){ const entrada=args.slice(1).join(' ');
   if(!entrada){ await responder(sock,jid,msg,'🎪 Use: $feira vender <item>\nEx: $feira vender ferro'); return; }
   let item=r.acharItem(entrada); let minerio=r.acharMinerio(entrada);
   // 'ferro' pode ser minério ou espada: vale o que a pessoa tem no inventário
   const candidatos=[minerio&&minerio.id,item&&item.id].filter(Boolean);
   const idItem=candidatos.find(c=>u.inventario.includes(c))||candidatos[0]||null;
   item=idItem?r.itemPorId(idItem):null; minerio=idItem?r.minerioPorId(idItem):null;
   if(!idItem){ await responder(sock,jid,msg,'🎪 Não conheço esse item 😅 Vê seu $inventario.'); return; }
   const idx=u.inventario.indexOf(idItem);
   if(idx<0){ await responder(sock,jid,msg,'🎪 Você não tem esse item no inventário.'); return; }
   if(item&&Object.values(u.equipado||{}).includes(idItem)){ await responder(sock,jid,msg,'🎪 Esse item tá equipado! Desequipa antes de vender.'); return; }
   const base=item?Math.floor(item.preco*0.5):minerio.precoVenda;
   const preco=Math.max(1,Math.floor(base*mult));
   u.inventario.splice(idx,1); const res=r.creditar(u,preco);
   reg(u,'🎪 Feira: vendeu '+idItem+' +'+fmt(res.creditado)); r.save(id,u);
   await responder(sock,jid,msg,'🎪 *VENDA NA FEIRA!*\n'+SEP+'\nVendeu *'+(item?item.nome:minerio.nome)+'* por *'+fmt(res.creditado)+' moedas* '+(pct>=0?'(preço bom hoje: +'+pct+'% 📈)':'(preço baixo hoje: '+pct+'% 📉)')+'\n👛 Carteira: *'+fmt(u.moedas)+' moedas*'); return; }
  const cont={}; u.inventario.forEach(i=>{ cont[i]=(cont[i]||0)+1; });
  const linhas=Object.entries(cont).slice(0,12).map(([idItem,qtd])=>{ const item=r.itemPorId(idItem); const minerio=r.minerioPorId(idItem);
   const base=item?Math.floor(item.preco*0.5):(minerio?minerio.precoVenda:0);
   return '• '+(item?item.emoji+' '+item.nome:(minerio?minerio.emoji+' '+minerio.nome:idItem))+' x'+qtd+' → *'+fmt(Math.max(1,Math.floor(base*mult)))+' moedas*'; });
  await responder(sock,jid,msg,'🎪 *FEIRA DO REINO*\n'+SEP+'\n📊 Preços de hoje: *'+(pct>=0?'+':'')+pct+'%* '+(pct>=10?'📈 Dia bom pra vender!':(pct<=-10?'📉 Dia fraco, talvez segurar...':'➡️ Dia normal.'))+'\n'+SEP+'\n'+(linhas.length?linhas.join('\n')+'\n\nVender: $feira vender <item>':'Seu inventário tá vazio 😅 Minera com $minerar!')); } };
