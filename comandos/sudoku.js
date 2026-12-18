// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const estado=new Map();
module.exports={name:'sudoku',aliases:[],description:"Sudoku gerado para completar célula a célula",
 async run(sock,msg,args){
 const jid=msg.key.remoteJid,nome=msg.pushName||'jogador(a)';
 const arg=(args[0]||'').toLowerCase();
 const mostra=j=>{let t='';for(let l=0;l<9;l++){for(let c=0;c<9;c++){
   const v=j.grade[l][c];t+=(v?v:'·')+' ';
   if(c===2||c===5)t+='| ';}t+='\n';if(l===2||l===5)t+='------+-------+------\n';}return t.trim();};
 if(!estado.has(jid)||arg==='novo'||arg===''){
  const base=[1,2,3,4,5,6,7,8,9];
  const embaralha=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]];}return a;};
  const nums=embaralha(base);
  const linhas=[0,1,2,3,4,5,6,7,8];
  const ordemBandas=embaralha([0,1,2]).flatMap(b=>embaralha([0,1,2]).map(x=>b*3+x));
  const ordemCols=embaralha([0,1,2]).flatMap(b=>embaralha([0,1,2]).map(x=>b*3+x));
  const solucao=ordemBandas.map(l=>ordemCols.map(c=>nums[(l*3+Math.floor(l/3)+c)%9]));
  const grade=solucao.map(l=>[...l]);let removidas=0;
  while(removidas<40){const l=Math.floor(Math.random()*9),c=Math.floor(Math.random()*9);
   if(grade[l][c]){grade[l][c]=0;removidas++;}}
  estado.set(jid,{grade,solucao,faltam:40,erros:0});
  return responder(sock,jid,msg,'🔢 *SUDOKU*\n━━━━━━━━━━━━━━━\n```\n'+mostra(estado.get(jid))+'\n```\n👉 Preencha: *$sudoku linha coluna número*\nExemplo: *$sudoku 1 3 7* (linha 1, coluna 3, número 7)\n🏳️ Ver solução: *$sudoku solucao*');}
 const j=estado.get(jid);
 if(arg==='solucao'||arg==='solução'){const sol={grade:j.solucao};estado.delete(jid);
  return responder(sock,jid,msg,'🔢 *SUDOKU — SOLUÇÃO*\n━━━━━━━━━━━━━━━\n```\n'+mostra(sol)+'\n```\n▶️ Novo jogo: *$sudoku*');}
 const l=parseInt(args[0])-1,c=parseInt(args[1])-1,n=parseInt(args[2]);
 if([l,c,n].some(isNaN)||l<0||l>8||c<0||c>8||n<1||n>9)
  return responder(sock,jid,msg,'⚠️ Use: *$sudoku linha coluna número* (tudo de 1 a 9). Ex.: *$sudoku 2 5 8*');
 if(j.grade[l][c])return responder(sock,jid,msg,'⚠️ Essa célula já está preenchida com *'+j.grade[l][c]+'*. Escolha uma vazia (·).');
 if(j.solucao[l][c]!==n){j.erros++;
  return responder(sock,jid,msg,'❌ O *'+n+'* não vai aí, '+nome+'! Erros: '+j.erros+'\n```\n'+mostra(j)+'\n```\n👉 Tente outra: *$sudoku linha coluna número*');}
 j.grade[l][c]=n;j.faltam--;
 if(j.faltam<=0){estado.delete(jid);
  return responder(sock,jid,msg,'🔢 *SUDOKU*\n━━━━━━━━━━━━━━━\n```\n'+mostra(j)+'\n```\n🏆 *Você completou o Sudoku, '+nome+'!* Erros: '+j.erros+'\n▶️ Novo jogo: *$sudoku*');}
 return responder(sock,jid,msg,'✅ *Certo!* '+n+' na linha '+(l+1)+', coluna '+(c+1)+'.\n```\n'+mostra(j)+'\n```\n🎯 Faltam *'+j.faltam+'* células | ❌ Erros: '+j.erros);
} };
