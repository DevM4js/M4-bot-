// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Menu refeito: espacado, com separador e linha pulada entre as
// partes, descricao curta pra nao quebrar na tela do celular.
const config = require('../config');
function texto(){ const p=config.prefix; return `╭━━━『 🛠️ FERRAMENTAS 』━━━╮

Figurinha e utilidades.

🎨 *FIGURINHAS E CRIAÇÃO*
${p}s — virar figurinha
${p}figaudio — figurinha com som
${p}figaleatoria — figurinha aleatória
${p}ttp <texto> — texto vira figurinha
${p}brat <texto> — figurinha brat
${p}emojimix — misturar 2 emojis
${p}take — figurinha com seu nome
${p}rename — figurinha com seu nome
${p}toimg — figurinha vira foto
${p}logo <estilo> — criar logo
${p}gerarnick — gerar nick

━━━━━━━━━━━━━━━

🌐 *INTERNET E MÍDIA*
${p}pesquisa <assunto> — pesquisar na web
${p}pinterest <termo> — buscar imagem
${p}ssweb <site> — print de site
${p}upload — link da foto
${p}encurtalink <link> — encurtar link
${p}verificar <link> — verificar link
${p}lerqr — ler QR Code
${p}qrcode <texto> — criar QR Code
${p}audio <texto> — voz do Google
${p}letra <artista> — letra da música

━━━━━━━━━━━━━━━

🌍 *TEMPO, DINHEIRO E CURIOSIDADES*
${p}clima <cidade> — clima de agora
${p}previsao <cidade> — previsão de 3 dias
${p}chuva <cidade> — vai chover hoje?
${p}sol <cidade> — nascer/pôr do sol
${p}cotacao — dólar, euro, libra
${p}bitcoin — preço do Bitcoin
${p}ethereum — preço do Ethereum
${p}feriado — próximos feriados
${p}cep <cep> — endereço pelo CEP
${p}espaco — notícia de espaço
${p}lancamento — lançamento de foguete
${p}fatogato — fato sobre gatos
${p}palavradodia — palavra do dia
${p}fato — fato curioso
${p}frase — frase aleatória
${p}receita — receita aleatória
${p}serie <nome> — buscar série/filme
${p}sonho <sonho> — significado do sonho

━━━━━━━━━━━━━━━

📝 *PESSOAL E GRUPO*
${p}nota — suas notas
${p}notas — listar notas
${p}lembrete <texto> — anotar lembrete
${p}aniversario — aniversários salvos
${p}signos — lista de signos
${p}horoscopo <signo> — horóscopo do dia
${p}afk <motivo> — avisar ausência
${p}enquete <pergunta> — criar enquete
${p}anuncio <texto> — anúncio pro grupo

━━━━━━━━━━━━━━━

🔧 *UTILIDADES*
${p}calc <conta> — calculadora
${p}tradutor <texto> — traduzir texto
${p}binario <texto> — texto em binário
${p}morse <texto> — texto em Morse
${p}inverter <texto> — inverter texto
${p}contar <texto> — contar letras/palavras
${p}imc <peso> — calcular IMC
${p}idade — calcular idade
${p}diaspara — dias que faltam
${p}base64 <texto> — codificar Base64
${p}desbase64 <código> — decodificar Base64
${p}hex <texto> — texto em hexadecimal
${p}maiuscula <texto> — texto em MAIÚSCULAS
${p}minuscula <texto> — texto em minúsculas
${p}embaralhar <texto> — embaralhar letras
${p}cor — cor aleatória
${p}senha — senha forte
${p}hora — hora de agora
${p}statusbot — status do bot
${p}apis — testar as APIs

━━━━━━━━━━━━━━━

📚 *APRENDER E ESCOLA*
${p}tabuada <número> — tabuada completa
${p}formulamat — fórmulas de matemática
${p}formulafisica — fórmulas de física
${p}formulaquimica — fórmulas de química
${p}verbo <verbo> — conjugar verbo
${p}sinonimo <palavra> — sinônimo
${p}antonimo <palavra> — antônimo
${p}significado <palavra> — significado
${p}inglesdodia — inglês do dia
${p}espanholdodia — espanhol do dia
${p}curiosidadehistoria — história curiosa
${p}curiosidadeciencia — ciência curiosa
${p}curiosidadeespaco — espaço curioso
${p}curiosidadecorpo — corpo humano


━━━━━━━━━━━━━━━

🧮 *CONVERSORES E CONTAS*
${p}km — km pra milhas
${p}milhas — milhas pra km
${p}celsius — °C pra °F
${p}fahrenheit — °F pra °C
${p}kg — kg pra libras
${p}libras — libras pra kg
${p}metros — metros pra pés
${p}pes — pés pra metros
${p}litros — litros pra galões
${p}gramas — gramas pra onças
${p}polegadas — polegadas pra cm
${p}jardas — jardas pra metros
${p}hectares — hectares pra m²
${p}conversortempo — converter minutos
${p}porcentagem — calcular %
${p}desconto — preço com desconto
${p}juros — juros compostos
${p}regra3 — regra de três
${p}mdc — MDC de 2 números
${p}mmc — MMC de 2 números
${p}fatorial — fatorial
${p}primo — é primo?
${p}romano — número romano
${p}media — média de notas
${p}area — área de forma
${p}perimetro — perímetro
${p}hipotenusa — hipotenusa
${p}equacao — equação 2º grau
${p}raiz — raiz quadrada
${p}potencia — potência

╰━━━『 ☠️ ${config.botName} • Vinícius (M4) 』━━━╯`; }
module.exports={texto};
