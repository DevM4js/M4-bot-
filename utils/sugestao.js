// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// "Voce quis dizer": quando a pessoa manda um comando que nao
// existe (ex: $antilin), sugere os comandos mais parecidos com
// porcentagem de semelhanca, pela distancia de edicao
// (Levenshtein): porcentagem = 100 * (1 - distancia/maior tamanho).
// Mostra ate 3 sugestoes acima de 50%, da maior pra menor.
function distancia(a,b){
  a=String(a||''); b=String(b||'');
  if(a===b) return 0;
  if(!a.length) return b.length;
  if(!b.length) return a.length;
  let anterior=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const atual=[i];
    for(let j=1;j<=b.length;j++){
      const custo=a[i-1]===b[j-1]?0:1;
      atual[j]=Math.min(
        anterior[j]+1,      // apagar
        atual[j-1]+1,       // inserir
        anterior[j-1]+custo // trocar (ou igual)
      );
    }
    anterior=atual;
  }
  return anterior[b.length];
}
function semelhanca(a,b){
  const maior=Math.max(String(a||'').length,String(b||'').length);
  if(!maior) return 100;
  return Math.round(100*(1-distancia(a,b)/maior));
}
// nomes: lista de nomes/aliases registrados (ou Map nome -> comando,
// ai nao sugere o mesmo comando duas vezes por nome e alias).
function sugerir(digitado,nomes,limite){
  const alvo=String(digitado||'').toLowerCase();
  if(!alvo) return [];
  const entradas=nomes instanceof Map?[...nomes.entries()]:nomes.map(n=>[n,null]);
  const melhorPorComando=new Map();
  for(const [nome,cmd] of entradas){
    const pct=semelhanca(alvo,String(nome).toLowerCase());
    if(pct<=50) continue;
    const chave=cmd||nome;
    const atual=melhorPorComando.get(chave);
    if(!atual||pct>atual.porcentagem) melhorPorComando.set(chave,{nome,porcentagem:pct});
  }
  return [...melhorPorComando.values()]
    .sort((x,y)=>y.porcentagem-x.porcentagem)
    .slice(0,limite||3);
}
module.exports={distancia,semelhanca,sugerir};
