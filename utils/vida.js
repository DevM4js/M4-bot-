// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// M4 BOT — respostas com vida: frases variadas, com personalidade.
// A marca do bot vive no codigo, nao nas mensagens: responder() manda
// so o texto, e a vida vem das frases em si.
// PERSONALIDADE (so o dono muda, com $personalidade):
// database/personalidade.json {modo:"normal"|"feliz"|"ignorante"}.
// - normal: as frases de sempre (padrao).
// - feliz: bem animado, "Ebaaa!", "Haha!", muitos emojis.
// - ignorante: seco e ironico, de brincadeira, SEM xingamento pesado
//   nem ofensa a grupo ("Ta, e dai?", "Fala logo.", "Nao enche.").
const fs=require('fs'); const path=require('path');
function modoAtual(){
  try{
    const d=JSON.parse(fs.readFileSync(path.join(__dirname,'..','database','personalidade.json'),'utf-8'));
    if(d&&['ignorante','normal','feliz'].includes(d.modo)) return d.modo;
  }catch(e){}
  return 'normal';
}
function sorteia(lista){ return lista[Math.floor(Math.random()*lista.length)]; }
// Separador padrao das mensagens caprichadas: uma linha bonita pra
// separar o titulo/frase do conteudo, sem virar cabecalho fixo.
const SEP='━━━━━━━━━━━━━━━';
function separador(){ return SEP; }
function erro(detalhe){
  const modo=modoAtual();
  let base;
  if(modo==='feliz'){
    base=[
      'Ops, deu ruim aqui 😅✨ Mas não desiste não, tenta de novo!',
      'Ih, falhou dessa vez 🙈 Haha, vai que na próxima vai! 😄',
      'Eita, não rolou agora 😬✨ Tenta mais uma vez aí, vai dar certo!',
    ];
  }else if(modo==='ignorante'){
    base=[
      'Deu ruim. E daí? Tenta de novo ou não, tanto faz.',
      'Falhou. Tá, e daí? Tenta outra vez.',
      'Não rolou. Se vira aí e tenta de novo.',
    ];
  }else{
    base=[
      'Opa, deu ruim aqui 😅 Tenta de novo daqui a pouco.',
      'Ih, falhou dessa vez 🙈 Tenta de novo, vai que vai.',
      'Eita, não rolou agora 😬 Tenta mais uma vez aí.',
    ];
  }
  return sorteia(base)+(detalhe?`\n${SEP}\n${detalhe}`:'');
}
function espera(assunto){
  const a=assunto||'isso';
  const modo=modoAtual();
  if(modo==='feliz'){
    return sorteia([
      `Ebaaa! Só um segundinho, tô preparando ${a} pra você... ⏳😄✨\n${SEP}`,
      `Haha, calma aí que ${a} já tá saindo! ✨🎉\n${SEP}`,
      `Segura aí! ${a} tá saindo do forno quentinho... 🔥😄\n${SEP}`,
    ]);
  }
  if(modo==='ignorante'){
    return sorteia([
      `Tá, tô fazendo ${a} aí... espera.\n${SEP}`,
      `Fala logo... tô fazendo ${a}, espera um pouco.\n${SEP}`,
      `${a} tá saindo. Não enche.\n${SEP}`,
    ]);
  }
  return sorteia([
    `Só um segundinho, tô preparando ${a}... ⏳\n${SEP}`,
    `Calma aí, já tô fazendo ${a}... ✨\n${SEP}`,
    `Segura que ${a} tá saindo do forno... 🔥\n${SEP}`,
  ]);
}
function sucesso(msg){
  const modo=modoAtual();
  if(modo==='feliz'){
    return sorteia([
      `Prontinho! Ebaaa! ✅😄✨\n${SEP}\n${msg}`,
      `Aqui está! Haha! 🎉😄\n${SEP}\n${msg}`,
      `Feito! Maravilha! 😎✨\n${SEP}\n${msg}`,
    ]);
  }
  if(modo==='ignorante'){
    return sorteia([
      `Tá pronto. Não precisa agradecer.\n${SEP}\n${msg}`,
      `Feito. Próximo.\n${SEP}\n${msg}`,
      `Aí está. Vê se usa direito.\n${SEP}\n${msg}`,
    ]);
  }
  return sorteia([
    `Prontinho! ✅\n${SEP}\n${msg}`,
    `Aqui está! 🎉\n${SEP}\n${msg}`,
    `Feito! 😎\n${SEP}\n${msg}`,
  ]);
}
// Espera da figurinha: o dono pediu o bot com vida, avisando
// "fazendo figurinha, aguarde um instante" antes de gerar.
function esperaFigurinha(){
  const modo=modoAtual();
  if(modo==='feliz'){
    return sorteia([
      `Fazendo sua figurinha... quer um café enquanto espera? ☕😄\n${SEP}`,
      `Ebaaa! Aguardando a figurinha sair do forno... 🎨✨\n${SEP}`,
      `Haha, sua figurinha já tá quase pronta, só um instante! ⏳🎉\n${SEP}`,
      `Caprichando na sua figurinha, aguarde um instante... ✨😄\n${SEP}`,
    ]);
  }
  if(modo==='ignorante'){
    return sorteia([
      `Fazendo sua figurinha. Aguarda aí.\n${SEP}`,
      `Tá, tô fazendo a figurinha... espera um instante.\n${SEP}`,
      `Figurinha saindo do forno. Não enche.\n${SEP}`,
    ]);
  }
  return sorteia([
    `Fazendo sua figurinha... quer um café enquanto espera? ☕\n${SEP}`,
    `Aguardando a figurinha sair do forno... 🎨\n${SEP}`,
    `Fazendo sua figurinha, aguarde um instante... 🎨\n${SEP}`,
    `Só um segundinho, tô preparando sua figurinha... ⏳\n${SEP}`,
    `Calma aí, sua figurinha tá quase pronta... ✨\n${SEP}`,
    `Tô caprichando na sua figurinha, já já ela chega! 😄\n${SEP}`,
  ]);
}
// Espera da musica: frases de festa que o dono ditou + variacoes.
function esperaMusica(){
  const modo=modoAtual();
  if(modo==='feliz'){
    return sorteia([
      `Aguarde um instante para começar a festa 🎉😄\n${SEP}`,
      `Hoje eu vou animar seu dia com uma música! 🎵✨\n${SEP}`,
      `Obrigado por me escolher pra tocar sua música, fico feliz com isso! 😄🎶\n${SEP}`,
      `Ebaaa! Preparando o som, já já a festa começa! 🔊🎉\n${SEP}`,
    ]);
  }
  if(modo==='ignorante'){
    return sorteia([
      `Tá, vou buscar sua música. Aguarda aí.\n${SEP}`,
      `Preparando a música... espera um instante.\n${SEP}`,
      `O som já vem. Não enche.\n${SEP}`,
    ]);
  }
  return sorteia([
    `Aguarde um instante para começar a festa 🎉\n${SEP}`,
    `Hoje eu vou animar seu dia com uma música 🎵\n${SEP}`,
    `Obrigado por me escolher pra tocar sua música, fico feliz com isso 😄\n${SEP}`,
    `Preparando o som pra você, só um instante... 🔊\n${SEP}`,
    `Já tô buscando sua música, segura aí que a festa vai começar! 🎶\n${SEP}`,
  ]);
}
// Linha de agradecimento do cartao BOT PLAY.
function agradecimentoMusica(){
  const modo=modoAtual();
  if(modo==='ignorante') return sorteia(['Aí está sua música. Aproveita.','Pronto, toca aí.']);
  if(modo==='feliz') return sorteia([
    'Obrigado por me escolher pra tocar sua música, fico feliz com isso! 😄🎶',
    'Que comece a festa! Aproveita o som! 🎉🔊',
  ]);
  return sorteia([
    'Obrigado por me escolher pra tocar sua música, fico feliz com isso 😄',
    'Que comece a festa, aproveita o som! 🎉',
    'Espero que anime seu dia! 🎵',
  ]);
}
// Comando que nao existe: avisa com vida e sugere os parecidos
// (com porcentagem de semelhanca, calculada em utils/sugestao.js).
function desconhecido(nome,prefixo,sugestoes){
  const modo=modoAtual();
  let abertura;
  if(modo==='feliz'){
    abertura=sorteia([
      `Haha, esse comando eu não conheço não 😄 ${prefixo}${nome}?`,
      `Opa, ${prefixo}${nome} não existe por aqui 🙈✨`,
    ]);
  }else if(modo==='ignorante'){
    abertura=sorteia([
      `${prefixo}${nome}? Não conheço. Escreve direito.`,
      `Esse comando não existe. Tá, e daí?`,
    ]);
  }else{
    abertura=sorteia([
      `Não conheço o comando ${prefixo}${nome} 😅`,
      `Hmm, ${prefixo}${nome} não existe por aqui 🤔`,
      `Esse eu não conheço: ${prefixo}${nome} 🙈`,
    ]);
  }
  if(sugestoes&&sugestoes.length){
    const linhas=sugestoes.map(s=>`• ${prefixo}${s.nome} — ${s.porcentagem}% parecido`);
    return `${abertura}\n${SEP}\nVocê quis dizer:\n${linhas.join('\n')}`;
  }
  return `${abertura}\n${SEP}\nDigita ${prefixo}menu pra ver todos os comandos.`;
}
module.exports={sorteia,erro,espera,sucesso,esperaFigurinha,esperaMusica,agradecimentoMusica,desconhecido,SEP,separador,modoAtual};
