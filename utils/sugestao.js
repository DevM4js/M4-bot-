// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// "Voce quis dizer": quando a pessoa manda um comando que nao
// existe (ex: $antilin), sugere os comandos mais parecidos com
// porcentagem de semelhanca, combinando distancia de edicao
// (Levenshtein e Damerau, que conta letra trocada de lugar como
// um erro so) com Jaro-Winkler. Erro comum de digitacao tem peso
// de verdade: "akf" e "afk" tem as mesmas letras e a sugestao
// vem no topo com chance alta; faltar ou sobrar uma letra tambem
// nao pode perder pra um comando qualquer que so compartilha
// algumas letras. Vale pra TODOS os comandos e aliases do mapa.
// Mostra ate 3 sugestoes boas (60% ou mais e perto da melhor),
// da maior pra menor: sugestao fraca ou muito atras da primeira
// so confunde quem ja errou o comando.
// Nome de comando sem diferenca de maiuscula/acento:
// $Áudio, $AUDIO, $áudio e $audio sao o mesmo comando.
function normalizarNome(s){
  return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
}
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
function jaroWinkler(a,b){
  a=String(a||''); b=String(b||'');
  if(!a.length||!b.length) return 0;
  if(a===b) return 1;
  const alcance=Math.max(0,Math.floor(Math.max(a.length,b.length)/2)-1);
  const usadoA=new Array(a.length).fill(false);
  const usadoB=new Array(b.length).fill(false);
  let combinacoes=0;
  for(let i=0;i<a.length;i++){
    const inicio=Math.max(0,i-alcance);
    const fim=Math.min(i+alcance+1,b.length);
    for(let j=inicio;j<fim;j++){
      if(!usadoB[j]&&a[i]===b[j]){
        usadoA[i]=true; usadoB[j]=true; combinacoes++; break;
      }
    }
  }
  if(!combinacoes) return 0;
  let transposicoes=0, k=0;
  for(let i=0;i<a.length;i++){
    if(!usadoA[i]) continue;
    while(!usadoB[k]) k++;
    if(a[i]!==b[k]) transposicoes++;
    k++;
  }
  const jaro=(combinacoes/a.length+combinacoes/b.length+
    (combinacoes-transposicoes/2)/combinacoes)/3;
  let prefixo=0;
  while(prefixo<Math.min(4,a.length,b.length)&&a[prefixo]===b[prefixo]) prefixo++;
  return jaro+(prefixo*0.1*(1-jaro));
}
// Damerau (transposicao de letras vizinhas = 1 erro, nao 2):
// e o erro classico de digitar rapido, tipo "akf" por "afk".
function distanciaDamerau(a,b){
  a=String(a||''); b=String(b||'');
  const d=[];
  for(let i=0;i<=a.length;i++){ d.push([i]); }
  for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++){
    for(let j=1;j<=b.length;j++){
      const custo=a[i-1]===b[j-1]?0:1;
      d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+custo);
      if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]){
        d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);
      }
    }
  }
  return d[a.length][b.length];
}
function mesmasLetras(a,b){
  if(a.length!==b.length) return false;
  return [...a].sort().join('')===[...b].sort().join('');
}
function ehSubsequencia(menor,maior){
  let i=0;
  for(const ch of maior){ if(ch===menor[i]) i++; if(i===menor.length) return true; }
  return i===menor.length;
}
// Pontuacao detalhada (com decimal) pra ordenar; a porcentagem
// exibida e essa pontuacao arredondada. Um erro de digitacao so
// (troca de lugar, falta ou sobra de letra) pesa muito mais que
// "compartilha umas letras" com um comando comprido qualquer.
function pontuacao(a,b){
  a=normalizarNome(a); b=normalizarNome(b);
  if(!a.length||!b.length) return 0;
  if(a===b) return 100;
  const maior=Math.max(a.length,b.length);
  let pontos=Math.max(100*(1-distancia(a,b)/maior),jaroWinkler(a,b)*100);
  const erros=distanciaDamerau(a,b);
  if(erros===1&&mesmasLetras(a,b)){
    pontos=Math.max(pontos,99);
  }else if(erros===1){
    // Faltar, sobrar ou trocar uma letra: tudo e um erro so e
    // merece chance alta. O tamanho parecido desempata a favor
    // do comando certo (quem digitou 3 letras provavelmente
    // queria um comando de 3, nao um de 2), e comeco/fim iguais
    // dao um empurraozinho final.
    pontos=Math.max(pontos,94-10/maior)-Math.abs(a.length-b.length);
    let comeco=0;
    while(comeco<Math.min(a.length,b.length)&&a[comeco]===b[comeco]) comeco++;
    let fim=0;
    while(fim<Math.min(a.length,b.length)-comeco&&
      a[a.length-1-fim]===b[b.length-1-fim]) fim++;
    pontos+=Math.min(0.5,(comeco+fim)*0.1);
  }else if(erros===2&&maior>=7){
    pontos=Math.max(pontos,90-20/maior);
  }
  return Math.min(99,pontos);
}
function semelhanca(a,b){
  const maior=Math.max(String(a||'').length,String(b||'').length);
  if(!maior) return 100;
  return Math.round(pontuacao(a,b));
}
// nomes: lista de nomes/aliases registrados (ou Map nome -> comando,
// ai nao sugere o mesmo comando duas vezes por nome e alias).
function sugerir(digitado,nomes,limite){
  const alvo=normalizarNome(digitado);
  if(!alvo) return [];
  const entradas=nomes instanceof Map?[...nomes.entries()]:nomes.map(n=>[n,null]);
  const melhorPorComando=new Map();
  for(const [nome,cmd] of entradas){
    if(cmd&&cmd.oculto) continue; // comando escondido nao aparece nem na sugestao
    const pontos=pontuacao(alvo,normalizarNome(nome));
    const pct=Math.round(pontos);
    if(pct<60) continue;
    const chave=cmd||nome;
    const atual=melhorPorComando.get(chave);
    if(!atual||pontos>atual.pontos){
      melhorPorComando.set(chave,{nome,porcentagem:pct,pontos});
    }
  }
  const ordenadas=[...melhorPorComando.values()]
    .sort((x,y)=>y.pontos-x.pontos);
  const topo=ordenadas.length?ordenadas[0].pontos:0;
  return ordenadas
    .filter((s,i)=>i===0||s.pontos>=topo-20)
    .slice(0,limite||3)
    .map(({nome,porcentagem})=>({nome,porcentagem}));
}
module.exports={normalizarNome,distancia,distanciaDamerau,jaroWinkler,pontuacao,semelhanca,sugerir};
