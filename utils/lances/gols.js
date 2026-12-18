// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Pasta lotada de variações da partida: jeitos de fazer gol.
// Cada um tem a animação da bola na tela (anim): a bola entra
// do jeito que o texto conta (cabeça, bomba, pênalti, falta…).
// Bonequinho mesmo, sem gráfico realista — e nunca um jogo
// igual ao outro: o sorteador não repete variação na partida.
module.exports = [
  // ── De cabeça ──────────────────────────────────────────────────
  { anim: 'cabeca', texto: 'sobe mais que todo mundo na área e testa firme pro fundo do gol' },
  { anim: 'cabeca', texto: 'aparece sozinho no segundo pau e cabeceia sem chance pro goleiro' },
  { anim: 'cabeca', texto: 'se antecipa ao zagueiro e desvia de cabeça no cantinho' },
  { anim: 'cabeca', texto: 'voa no cruzamento e manda uma cabeçada mortal' },
  { anim: 'cabeca', texto: 'ganha no alto depois do escanteio e testa pra rede' },
  { anim: 'cabeca', texto: 'cabeceia pra baixo, a bola quica e morre no fundo do gol' },
  // ── Bomba de fora da área ──────────────────────────────────────
  { anim: 'bomba', texto: 'solta a bomba de fora da área e acerta o ângulo' },
  { anim: 'bomba', texto: 'arruma pra direita e fuzila de longe, sem chance pro goleiro' },
  { anim: 'bomba', texto: 'pega a sobra na entrada da área e manda um foguete' },
  { anim: 'bomba', texto: 'chuta de primeira de fora da área e a bola só para na rede' },
  { anim: 'bomba', texto: 'solta o pé de longe e a bola entra no canto alto' },
  { anim: 'bomba', texto: 'bate forte de fora, a bola desvia no caminho e engana o goleiro' },
  // ── Colocado / categoria ───────────────────────────────────────
  { anim: 'colocado', texto: 'bate colocado no cantinho, com categoria' },
  { anim: 'colocado', texto: 'tira do goleiro com um toque sutil e manda pro fundo' },
  { anim: 'colocado', texto: 'bate de chapa, a bola faz a curva e entra rente à trave' },
  { anim: 'colocado', texto: 'finge que vai bater forte e só rola no canto oposto' },
  { anim: 'colocado', texto: 'bate cruzado, rasteiro, no cantinho mais longe do goleiro' },
  // ── Contra-ataque ──────────────────────────────────────────────
  { anim: 'contraataque', texto: 'aproveita o contra-ataque, sai na cara do gol e toca na saída do goleiro' },
  { anim: 'contraataque', texto: 'dispara em velocidade, deixa o marcador no chão e manda pra rede' },
  { anim: 'contraataque', texto: 'recebe livre no contra-ataque e só empurra pro gol vazio' },
  { anim: 'contraataque', texto: 'puxa o contra-ataque, corta pra dentro e bate no canto' },
  { anim: 'contraataque', texto: 'ganha na corrida da defesa inteira e finaliza com calma' },
  // ── Pênalti ────────────────────────────────────────────────────
  { anim: 'penalti', texto: 'cobra o pênalti com categoria e desloca o goleiro' },
  { anim: 'penalti', texto: 'bate o pênalti forte no canto alto, sem chance' },
  { anim: 'penalti', texto: 'espera o goleiro cair e rola o pênalti no meio do gol' },
  { anim: 'penalti', texto: 'manda o pênalti na gaveta, o goleiro nem sai na foto' },
  // ── Falta ──────────────────────────────────────────────────────
  { anim: 'falta', texto: 'bate a falta com efeito por cima da barreira e acerta o ângulo' },
  { anim: 'falta', texto: 'cobra a falta no canto do goleiro e surpreende todo mundo' },
  { anim: 'falta', texto: 'manda a falta com curva, a bola beija a trave e entra' },
  { anim: 'falta', texto: 'bate a falta rasteira por baixo da barreira que pulou' },
  // ── Bicicleta / voleio / golaço ────────────────────────────────
  { anim: 'bicicleta', texto: 'vira uma bicicleta espetacular e manda no ângulo' },
  { anim: 'bicicleta', texto: 'pega de voleio de primeira e faz um golaço de placa' },
  { anim: 'bicicleta', texto: 'ajeita no peito e solta um voleio sem deixar a bola cair' },
  { anim: 'bicicleta', texto: 'faz o giro de costas pro gol e manda de bicicleta' },
  // ── Cobertura ──────────────────────────────────────────────────
  { anim: 'cobertura', texto: 'vê o goleiro adiantado e manda por cobertura, de longe' },
  { anim: 'cobertura', texto: 'encobre o goleiro com um toque de categoria' },
  { anim: 'cobertura', texto: 'dá um chapéu no goleiro e só empurra pra rede' },
  // ── Na raça / rebote ───────────────────────────────────────────
  { anim: 'rebote', texto: 'aproveita o rebote do goleiro e manda pro fundo do gol' },
  { anim: 'rebote', texto: 'se joga de carrinho na pequena área e empurra pra rede' },
  { anim: 'rebote', texto: 'briga pela bola na área, ganha no corpo e finaliza na raça' },
  { anim: 'rebote', texto: 'aparece no rebote da trave e só completa pro gol' },
  { anim: 'rebote', texto: 'pressiona a saída de bola, rouba do zagueiro e faz o gol' },
];
