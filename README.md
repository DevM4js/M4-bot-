# M4 BOT 🤖

Bot de WhatsApp em Node.js + Baileys.
Prefixo: **`$`**
Versão: **2.17.20 — mute1 e mute2 de ADM no menu ADM: $mute1 @pessoa apaga tudo que a pessoa mandar no grupo (aviso curto só na primeira vez), $mute2 @pessoa bane ela se mandar qualquer coisa, $unmute1/$unmute2 tiram o mute e $mutados lista quem está mutado; só ADM do grupo ou dono usa, não muta ADM nem dono, marcar ou responder a mensagem da pessoa, persistido por grupo com identidade LID/telefone resolvida e aviso quando o bot precisa ser ADM pra apagar/banir. $soadm on/off deixa o bot livre só pra ADM naquele grupo (não-ADM recebe aviso curto no máximo 1 vez por minuto e depois silêncio; ADM e dono usam normal). GIFs das interações conferidos de novo: se o GIF principal não baixar ou não converter, tenta a fonte reserva em vez de mandar .gif cru, sempre leve com gifPlayback. 542 comandos. Antes: 2.17.19 — ranks de brincadeira do grupo no menu Brincadeiras: $rankgays, $rankcorno, $ranklesbicas, $rankpassivas, $ranklegal e $rankativo mostram top 10 marcando as pessoas de verdade, com medalhas, porcentagem e foto normal de perfil de quem ficou em 1º lugar (sem foto, imagem padrão; nada de figurinha). $rankativo (só ADM do grupo e dono) ordena pela atividade total e mostra mensagens, comandos e figurinhas reais de cada pessoa no grupo (figurinha normal, com som ou Lottie conta no contador persistido) e $ranklegal usa reputação + participação; os ranks de zoeira têm porcentagem fixa durante o dia pra render discussão sem mudar toda hora. Só funciona em grupo; no PV avisa bonito. 537 comandos. Antes: 2.17.18 — interações picantes como GIF de verdade: leve (<2MB, ~480px, poucos segundos, loop gifPlayback, abrindo sozinho), baixando o SD, comprimindo/cortando com ffmpeg e validando o tamanho antes de enviar; não coube, tenta o próximo resultado e depois a foto de reserva, nunca manda vídeo pesado pra baixar. Menção nas interações (picantes e normais) com nome de verdade: resolve LID→telefone nos participantes e manda mentions, nada de número cru. 532 comandos. Antes: 2.17.17 — RPG completo: carteira x conta ($saldo/$depositar/$sacar, roubo só pega a carteira), $roubar com 5 min de espera e tempo restante exato, teto de saldo na economia, mineração com picaretas e durabilidade ($minerar/$mercador/$reparar), $colher plantas/ervas, missões diárias reais ($missoes), $equipamentos/$forjar/$encantar, $equipar pelo nome, loja M4 com mais armas e ferramentas funcionais (kit de reparos, cofre, vara, lanterna, kit de forja, pena de fênix, pedra da evolução), item quebrado some e pode comprar de novo, perfil RPG no modelo do dono ($statusrpg) com classe/habilidades/streak/prestígio/karma, dois níveis separados (patente do bot por mensagens x nível RPG jogando), $bossrpg com HP/recompensa/nível ideal, $perfil com foto e contadores do grupo, bem-vindo/saída com foto de quem entra/sai, atalhos do dono $dar/$darnivel/$darnivelrpg e interações novas com GIF ($bater, $rir, $envergonhado, $convencido, $provocar). 532 comandos. Antes: 2.17.16 — mensagem de comando desconhecido refeita como painel lindão no estilo do bot (caixa com o nome atual, divisórias, emojis e negrito), mantendo o comando digitado, até 3 sugestões ordenadas com a chance em % e a dica do menu, tudo respeitando a personalidade ativa e o prefixo dinâmico. A busca de parecidos considera todos os 520 comandos e aliases e reconhece erro comum de digitação (letra trocada de lugar, faltando ou sobrando), ex.: $akf sugere $afk com chance alta. 520 comandos. Antes: 2.17.15 — correção do AFK que voltava sozinho: depois do $afk o bot mandava "BEM VINDO DE VOLTA ... 1 segundo offline" na hora e apagava a ausência recém-criada. Agora a volta só dispara em mensagem de verdade da pessoa depois da folga de 5 segundos — não dispara no próprio $afk/$ausente, na reentrega dele, em eco do bot, em evento interno do WhatsApp nem em mensagem com horário anterior à criação. Marcar/responder continua mostrando o painel de ausente com anti-spam. 520 comandos. Antes: 2.17.14 — comando novo $mudarnome <nome novo> (só dono, aliases $nomebot/$mudarnomebot): muda o nome do PERFIL do WhatsApp do número do bot, que é o nome que todo mundo vê nos grupos e no PV, e salva em database/config.json pra menus e respostas usarem o nome novo na hora e depois de reiniciar; $mudarnome sem texto mostra o nome atual e como usar, nome acima de 25 caracteres (limite do WhatsApp) é recusado com aviso, e se o WhatsApp recusar (ex.: trocas seguidas) o bot avisa o motivo real sem fingir que mudou. Cabeçalho/rodapé dos menus agora mostram o nome atual do bot. 520 comandos. Antes: 2.17.13 — $adddinheiro e $addnivel SEM LIMITE (o dono adiciona quanto quiser: vale 50000000, 1.000.000, 1kk, 2,5kk, 1m; painel com número formatado), RPG lotado de itens: loja com 51 itens por categoria ($loja armas/armaduras/escudos/acessorios/pocoes) — mais armas e armaduras, acessórios equipáveis (anel, amuleto, capa, botas, elmo, com dano/defesa/crítico/esquiva/HP), itens lendários do Infinito e poções/consumíveis de verdade (poção leve/de vida/grande/máxima, antídoto, elixir de força e de defesa, poção da sorte com crítico e moedas bônus, elixir de XP dobrado por 1 hora, pergaminho de fuga que salva as moedas na derrota e elixir do infinito) usados com o novo $usar <item>, efeitos aparecendo no $statusrpg e valendo na luta do $boss; $curar usa a melhor poção da mochila. Painel de volta do AFK no formato do dono: ✅ BEM VINDO DE VOLTA com @pessoa e o tempo offline. 519 comandos. Antes: 2.17.12 — RPG de verdade: loja de armas e armaduras ($loja/$lojarpg com 18 itens, da Adaga e Armadura de Couro até Excalibur Lendária e Armadura Celestial, com preço, dano/defesa e nível mínimo), $comprar <item> debita das moedas e equipa sozinho se for melhor, $equipar, $inventario/$mochila mostrando equipados, chefões no $boss (6 chefões do Goblin Rei ao Deus da Guerra, batalha por turnos com dano da arma + defesa da armadura + nível, crítico e esquiva; vencer paga moedas + XP, perder desmaia e perde um pouco das moedas; cooldown de 10 min; $boss lista mostra todos), $curar (poção ou pagando), $statusrpg com dano/defesa/HP/vitórias, HP que regenera com o tempo — e poderes de dono no menu do dono: $addnivel/$tirarnivel e $adddinheiro/$tirardinheiro @pessoa (marcar ou responder), caindo no XP e no saldo reais. 518 comandos. Antes: 2.17.11 — AFK funcional com painéis ($afk <motivo> salva a ausência, quem marcar OU responder a pessoa no grupo vê o painel de usuário ausente com tempo e motivo, anti-spam de 60s, e quando ela mandar mensagem o AFK sai sozinho com painel de volta), $audio consertado (o MP3 ia marcado como nota de voz e não tocava; agora converte pra opus/ogg com ffmpeg e manda nota de voz de verdade, com fonte reserva translate.googleapis.com) e figurinha com som renomeada pra $figaudio ($s_audio virou alias; aceita vídeo/GIF respondido e foto com legenda marcando áudio, falha cai pro pareado com motivo no terminal). 511 comandos. Antes: 2.17.10 — figurinha com som salvável e bio visível: o EXIF da bio (pack/autor) estava gravado com 4 bytes zerados a mais e o offset apontando pros zeros, então o WhatsApp não lia os nomes embaixo da figurinha — corrigido no formato exato (estática, animada e com som, esta com o hash do áudio no EXIF). $s_audio agora gera a figurinha animada de até 5s já dentro do limite que o WhatsApp salva (512x512, ≤500KB, reduzindo fps/qualidade/tamanho se precisar), áudio opus mono 48kHz de até 5s, confere url/directPath/mediaKey/hashes/fileLength das duas mídias antes de enviar e, se algo ficar inválido, cai pro envio pareado figurinha+áudio em vez de mandar sound sticker quebrada; o terminal registra o caminho usado e os tamanhos. Figurinha estática também respeita o limite de 100KB e $rename/$take reconvertem figurinha grande demais ou fora de 512x512. 511 comandos. Antes: 2.17.9 — $rename instantâneo igual ao $take: respondendo uma figurinha com $rename ou $take sem texto, ela volta só com o nome de quem usou na bio (pack e autor), sem o nome do bot; com texto, $rename <nome> e $rename <pack> | <autor> continuam do seu jeito. Figurinhas criadas pelo bot ($s etc.) continuam com nome de quem usou + M4 BOT. 511 comandos. Antes: 2.17.8 — mídia +18 entregue no grupo mesmo (pedido do dono; $midia18 pv volta a mandar pro privado, $midia18 grupo entrega no grupo, padrão grupo) e correção da entrega que sumia: o destino antigo montava um "número" a partir do LID de quem pediu e a mídia ia pra um endereço inexistente, sem erro nenhum; agora resolve o telefone de verdade (participantAlt/telefone dos participantes do grupo) e só usa LID se não houver telefone, registrando no terminal. Cadeia +18 com teto de tempo por etapa e no total (estourou, cai pra fonte seguinte) e nunca silêncio: se a entrega falhar, avisa no chat e registra o motivo real no terminal. Figurinha com bio de quem usou (pack M4 BOT, autor = nome da pessoa) conferida no caminho ffmpeg, estática e animada, e novo $rename <nome> (ou $rename <pack> | <autor>) respondendo uma figurinha pra renomear a bio dela. $s_audio agora manda figurinha com som EMBUTIDO (sound sticker do WhatsApp: audioStickerMessage com o áudio do vídeo, cortado em 5s, dentro do stickerMessage; bio mantida) e só cai pro envio pareado figurinha+áudio se a montagem falhar. 511 comandos. Antes: 2.17.7 — aviso de ffmpeg no boot corrigido: a conferência chamava `ffmpeg --version` (dois traços), que o ffmpeg rejeita mesmo instalado, então o aviso aparecia à toa; agora executa `ffmpeg -version` e `yt-dlp --version` direto no binário, sem depender do programa `which` (que nem sempre existe no Termux). 509 comandos. Antes: 2.17.6 — auditoria profunda e correções de verdade: download de mídia marcada pelo caminho oficial do Baileys (downloadContentFromMessage + reupload de mídia expirada) — era isso que quebrava $ftmenu, $ftbv/$ftback e figurinha no celular; mensagem efêmera/visualização única desembrulhada (comando na legenda e mídia citada reconhecidos); vídeo +18 normalizado antes de enviar (H.264, yuv420p, faststart, máx. 720p, áudio AAC, mirando abaixo de 16MB, preferindo a versão SD) pra abrir no WhatsApp, idem TikTok/Twitter; rede de segurança global (erro em qualquer comando não derruba nem trava o bot, usuário recebe aviso e o terminal registra comando e motivo); boot avisa se faltar ffmpeg/yt-dlp com o comando de instalação; $imagem em 512x512 (1024 a API gratuita recusava com 402), $meme com fonte reserva (meme-api fora do ar), $brat direto na fonte que funciona. 509 comandos. Antes: 2.17.5 — $ping virou cartão de status completo, nada de só "pong": latência medida de verdade, tempo online, versão, total de comandos, memória do bot e do aparelho, CPU, Node.js, plataforma, prefixo e dono, com frase viva conforme a latência (voando/rápido/lento) respeitando a personalidade. Antes: 2.17.4 — VIP por grupo e VIP geral: $vipgp @pessoa dá VIP só naquele grupo, $vipbot @pessoa dá VIP em todos os grupos que têm o bot (e no PV); $tirarvipgp/$tirarvipbot tiram. Fluxo VIP auditado de ponta a ponta: ao dar/tirar VIP, o bot resolve o par LID+telefone da pessoa marcada e salva/remove todos os formatos — era isso que fazia o VIP não reconhecer depois (menção vinha como LID e o comando chegava como telefone, ou o contrário). Comparação de número tolera com/sem 55 e com/sem nono dígito. Novo $meustatus mostra como o bot te enxerga (número, dono SIM/NÃO, VIP geral/grupo, patente) pra diagnosticar .env e identidade ao vivo. 509 comandos. Antes: 2.17.3 — menu +18 inteiro só pra VIP (até executar o $menu18; interações, fotos, vídeos, $atrizes, $onlyfans e $amadora com cadeado pra quem não é VIP) e dono destrancado de tudo: os dois números do .env (OWNER_NUMBER e BOT_NUMBER, só no .env do celular, nunca no código/zip) usam comando de dono e comando VIP sempre, sem precisar de premium; placeholder no .env é ignorado sem travar nada. $addvip/$tirarvip dão e tiram VIP, $destravar18 on/off libera o +18 pra geral ou volta a ser só VIP, patente exclusiva do dono 🐐👑 DONO Lv.777 no menu e no $nivel (só pros dois números do .env) e dono/bot não ganham XP. Antes: 2.17.2 — foto/GIF no bem-vindo e na saída por marcação, sem link: $ftbv/$ftback (ADM marca foto, GIF ou vídeo curto e vira a mídia da mensagem; $ftbv remover apaga) e foto no menu principal: $ftmenu (só dono marca a foto, o $menu manda ela primeiro e o menu clicável logo depois; $ftmenu remover volta ao normal). Antes: 2.17.1 — bem-vindo e saída agora são de ADM de verdade: qualquer ADM do grupo configura ($bemvindo/$saida on/off/texto/foto/teste), além do dono; a trava antiga comparava o ID cru e barrava ADM real (LID/sufixo de dispositivo) — corrigido em todos os comandos de ADM do grupo (ban, mute, regras, antipalavra, citar...), e bemvindo/saida saíram do menu do dono. Antes: 2.17.0 — 500 comandos no total (+120 novos: IA criativa, interações com GIF, quizzes, conversores/calculadoras, frases e dicas, RPG com reino/castelo/dragão/montaria, baixar áudio/vídeo de link, capa de álbum, modo lento e só-ADM) e correção do nível: o XP agora é creditado na identidade real de quem manda (participant/participantAlt/remoteJidAlt), nunca no JID do grupo — subir de nível não conta mais pra todo mundo. Antes: 2.16.0 — menus refeitos pra entender fácil: cada menu numa mensagem só, seções divididas por linha divisória com linha em branco, sem barrinha e descrição curta que não quebra na tela do celular. Antes: 2.15.0 — lotado de comandos novos (380 no total): IA criativa, jogos, zoeira, aprender, download de qualquer link ($baixar/$facebook/$kwai/$soundcloud via yt-dlp, $wallpaper HD), admin pro ($avisogrupo, $marcarinativos/$limparinativos com rastreio de atividade, $antifakefoto, $criargrupo/$sairgrupo do dono, $revogarlink/$linknovo, ADM temporário) e economia 2.0 ($lojapet/$venderpet/$trocarpet, empresa com $empreender/$contratar/$salario/$aposentar, fazenda com $plantar/$colher/$vendercolheita, $loteriadiaria, $rifa, $leilao, $apostarcorrida). Antes: 2.14.0 — $dono com elogio pro chefão Vinícius (M4), marca de autoria reforçada em todos os códigos, $atrizes expandido pra 38 nomes (e o $porn sem argumento mostra a lista pra escolher; o cadeado VIP vale ao pedir o vídeo), novos $onlyfans (lista de criadoras famosas ou busca mídia pública) e $amadora (vídeo amador público), bot lotado com 23 comandos novos ($bitcoin/$ethereum via CoinGecko, $bola8, $elogio, $cantada, $desculpa, $tarot, $sorte, $imc, $idade, $diaspara, $base64/$desbase64, $hex, $maiuscula/$minuscula, $embaralhar, $avatar, $infogrupo, $listadm, $feriado), mensagens mais bonitas (separador caprichado nas esperas, erros, sucessos, cartão BOT PLAY, $nivel, $dono, aviso de aluguel, cadeado VIP e sugestão de comando), esperas divertidas (figurinha: "quer um café enquanto espera? ☕"; música: "aguarde um instante para começar a festa 🎉" e agradecimento no BOT PLAY), figurinha funcionando de verdade (foto vira figurinha 512x512, vídeo/GIF vira figurinha animada de até 10 segundos com bio pack/autor, $s_audio manda figurinha + áudio extraído do vídeo, sem ffmpeg o bot explica o comando exato pkg install ffmpeg -y, comandos de figurinha também no $menugeral),  380 comandos, menu clicável só no principal (o $menu vira lista tocável no WhatsApp e cada opção abre o submenu em texto em caixa; se o WhatsApp bloquear o botão, cai pro menu de texto), $porn exclusivo VIP, nível mais difícil (3 XP por mensagem, patente nova a cada 5 níveis: Bronze, Prata, Ouro, Platina, Diamante, Mestre e Desafiante no Lv.36), menus refeitos pra entender fácil (toda linha com descrição do que o comando faz, seções claras, mais usados primeiro), +18 que sempre entrega algo (RedGifs insiste até 3 vezes com token novo; se o vídeo falhar, vem thumb + link do Eporner; depois foto de reserva do waifu.pics/nekos.life; se tudo cair, vem texto com link de busca — comando +18 nunca volta de mãos vazias), GIF das interações com timeout maior e retry, install.sh confere ffmpeg e yt-dlp no fim e avisa o comando manual se faltar, $imagem (IA gera foto a partir da descrição), anti-link de verdade ($antilink hard apaga e remove, soft só apaga, grupo só link de convite), $antiflood (trava quem flooda), $bloqueargrupo/$desbloqueargrupo (só dono), sistema de aluguel por grupo ($addaluguel/$delaluguel/$aluguel, ligado por padrão: grupo sem aluguel não executa comando), próprio número do bot usando o bot em qualquer chat, comando errado sugere o parecido com porcentagem ("você quis dizer"), figurinha e downloads avisam "aguarde um instante" antes de gerar, $play/$playvideo/$mp3/$youtube baixando com yt-dlp (sem yt-dlp o bot usa o plano B @distube/ytdl-core), menus em caixa (principal só com suas informações e links dos submenus, $menuia e $menugeral), GIF das interações convertido pra MP4 (abre de verdade), vídeos de atrizes em vídeo normal, $audio com voz do Google, personalidade do bot, respostas inteligentes, $indicacao/$bug pro PV do dono, $apis e $mudarapi**

> As respostas do bot não têm mais cabeçalho nem marca d'água:
> elas são limpas, com a voz do bot. A marca (M4 BOT / Vinícius)
> vive dentro do código, no topo de cada arquivo, como nos outros bots.

## ⚠️ Aviso
Bot não oficial. Risco de banimento do número.
Use um número secundário para o bot, não faça spam.
A forma oficial é a API do WhatsApp Business.

---

## Passo a passo completo (celular)

O passo a passo detalhado, com cada comando explicado, está em
**[COMO-INSTALAR.md](COMO-INSTALAR.md)**. Aqui vai o resumo.

### 1. Instalar o Termux (só na primeira vez)

Não baixe o Termux da Play Store: aquela versão é velha e dá erro.
Baixe da **F-Droid**, que é a loja oficial do Termux:

1. No Chrome do celular, abra **f-droid.org**
2. Toque em **Download F-Droid** e instale o aplicativo F-Droid
3. Abra o F-Droid, pesquise **Termux** e toque em **Instalar**
4. Se você já tem o Termux da Play Store, desinstale ele primeiro:
   as duas versões não funcionam juntas.

Dá para baixar o Termux direto também, sem instalar o F-Droid:
abra **f-droid.org/en/packages/com.termux/** e toque em **Download APK**.

### 2. Instalar o Node.js e o Git (só na primeira vez)

Abra o Termux e cole isso:
```
pkg update -y && pkg install nodejs git -y
```

### 3. Baixar o bot
```
git clone https://github.com/DevM4js/M4-bot-.git M4-bot
cd M4-bot
```

### 4. Instalar e testar em 1 comando
```
bash install.sh
```
Ele instala tudo, cria o `.env` se não existir e testa os comandos.
Se aparecer `10 ok, 0 com erro`, tá pronto.

### 5. Ligar o bot
```
npm start
```

Vai aparecer:
```
Como voce quer conectar?
1: QR Code
2: Codigo de pareamento
Digite 1 ou 2:
```

- Digite **`2`** (código de pareamento) e aperte Enter.
  É o jeito certo com um celular só: o QR Code precisa de outro
  aparelho para escanear.
- Ele vai pedir o número do bot. Digite o número com DDI,
  por exemplo `55xxxxxxxxxxx`, e aperte Enter.
  Pode digitar curto também: só com DDD (ex: `4199999999`)
  que o bot completa o `55` sozinho. Se digitar só o número
  (ex: `99999999`), ele pergunta o DDD.
- Vai aparecer um código no terminal, tipo `ABCD-1234`.
  No WhatsApp **desse número**, vá em
  **Configurações > Aparelhos conectados > Conectar com número de telefone**
  e digite esse código **na hora, sem fechar o Termux**.
  Use o código que apareceu por último: o bot não gera outro sozinho.

Pronto. No WhatsApp, mande `$menu` para ver o menu.

### 6. Ligar de novo, nos outros dias

Só isso:
```
cd M4-bot
npm start
```

### 7. Atualizar o bot

Quando sair uma versão nova:
```
cd M4-bot
git pull
npm install --omit=optional
npm start
```
Se o `git pull` der erro falando de `package-lock.json`, rode antes:
```
rm package-lock.json
git pull
```

---

## Somente o número do dono

No arquivo `.env`, só precisa do número do dono, para suporte.

Exemplo:
```
BOT_NAME=M4 BOT
BOT_AUTHOR=Vinícius
BOT_NICKNAME=M4
BOT_NUMBER=
OWNER_NUMBER=55xxxxxxxxxxx
USE_PAIRING=true
PREFIX=$
```

- `OWNER_NUMBER` = o seu número, do dono, para suporte.
  É esse que aparece na marca d'água e no comando `$dono`.
- `BOT_NUMBER` = o número do bot. Pode deixar vazio:
  o bot pergunta esse número no terminal quando você escolhe a opção `2`.

Não coloque o número do bot no GitHub. Ele só fica no seu `.env`.

---

## Se der erro

- **`CANNOT LINK EXECUTABLE "node": cannot locate symbol "_ZNSt6__ndk113__hash_memoryEPKvm"`** = o Node.js está mais novo que as bibliotecas do Termux. Rode `pkg update -y && pkg upgrade -y` e depois `pkg install nodejs -y`. Teste com `node -v`. Se continuar, o Termux é a versão velha da Play Store: desinstale e instale da F-Droid.
- **`git: command not found`** = faltou o Git. Rode `pkg install git -y`
- **`node: command not found`** = faltou o Node.js. Rode `pkg install nodejs -y`
- **`Cannot find module 'qrcode-terminal'`** = o `npm install` não terminou.
  Rode `npm install` e depois `npm start`. Sem ele o bot não quebra:
  ele avisa e usa o código de pareamento (opção 2).
- **`npm install` falhou com `EALLOWGIT`** = o npm novo bloqueia pacotes que vêm do Git. Na versão 2.2.1 já está corrigido. Se ainda estiver na versão antiga, rode `npm install --omit=optional --allow-git=all`, ou atualize com `git pull` e rode `npm install --omit=optional` de novo.
- **`npm install` falhou com `ECONNABORTED`** = a internet cortou no meio
  do download. Rode `npm install --omit=optional` de novo.
  Se repetir, troca de Wi-Fi para dados móveis, ou vice-versa.
- **Código de pareamento não aparece** = deixa o bot ligado esperando.
  Ele tenta conectar sozinho e o código aparece quando conectar.
  Pode demorar uns segundos. Não aperte Ctrl+C no meio.
- **Código sempre dá errado** = confira 3 coisas: o código é o **último**
  que apareceu no terminal; você digitou no WhatsApp **do número do bot**;
  e o bot continua ligado no Termux. Se fechar o bot, o código morre.
- **`npm install` com erro de `sharp`** = o `wa-sticker-formatter` é opcional
  e não quebra a instalação. Rode `npm install --omit=optional`.
  A figurinha funciona normal, só sem a bio.

---

## Comandos principais

`$menu` `$jogos` `$download` `$menurpg` `$premium` `$menudono` `$menu18` `$ferramentas` `$admin`
`$nivel` `$topnivel` — nível e XP: cada mensagem vale 3 XP (a cada 90s), patentes Bronze (Lv.1-5), Prata (6-10), Ouro (11-15), Platina (16-20), Diamante (21-25), Mestre (26-35) e Desafiante (36+)

`$s` `$fig` `$figaudio` `$toimg` `$brat` `$figaleatoria` `$fig18` `$emojimix` `$ttp` `$take` `$logo`

`$play` `$playvideo` `$letra` `$tiktok` `$tiktokmp3` `$instagram` `$youtube` `$mp3` `$spotify` `$twitter`

`$criarconta` `$perfil` `$trabalhar` `$roubar` `$lutar` `$rank` `$loja` `$comprar` `$diario` `$apostar`
`$depositar` `$sacar` `$pix` `$vender` `$minerar` `$pescar` `$cacar` `$coletar` `$treinar`
`$explorar` `$masmorra` `$boss` `$duelo` `$crime` `$casar` `$namorar` `$divorciar`
`$pets` `$adotar` `$alimentar` `$missoes` `$rep` `$toprep` `$conquistas` `$inventario` `$moedas`
`$classe` `$habilidade` `$torneio` `$investir` `$emprego` `$cozinhar` `$craftar` `$clan` — RPG completo: classes, profissões, torneio, investimento, culinária, crafting e clãs

`$beijo` `$abraco` `$carinho` `$tapa` `$soco` `$morder` `$matar` (anime, sem gore) — todas com GIF
`$dancar` `$chorar` `$sorrir` `$acenar` `$cutucar` — interações novas, com GIF
`$sexo` `$foder` `$chupar` `$gozar` `$dominar` `$amarrar` `$surra` `$lamber` (+18, com consentimento, com GIF — a mídia vai para o PV)
`$cavalgar` `$oral` `$anal` (+18, com consentimento, com GIF — a mídia vai para o PV)
`$porn` (👑 só VIP; sem argumento mostra as atrizes) `$atrizes` (⭐ 38 nomes) `$onlyfans` `$amadora` `$pack` `$foto18` `$hentai` `$peito` `$boquete` `$videomiakhalifa` (+18, fotos e vídeos vão para o PV, não aparecem no grupo)

`$ia` `$imagem <descrição>` — IA gera uma foto `$pesquisa` `$previsao` `$pinterest` `$tradutor` `$ssweb` `$lerqr` `$encurtalink`
`$chuva` `$sol` `$espaco` `$lancamento` `$fatogato` — clima, espaço e curiosidades

`$quiz` `$quizanime` `$quizciencia` `$quizhistoria` `$quizfilmes` `$quizgeografia`
`$velha` `$lig4` `$forca` `$wordle` `$blackjack` `$slots` `$loteria` `$charada`

`$corno` `$lesbica` `$feio` `$gostoso` `$chato` `$gay` `$ship` `$casal` `$gayometro` — diversão com %
`$rankgays` `$rankcorno` `$ranklesbicas` `$rankpassivas` `$ranklegal` `$rankativo` — ranks do grupo com foto do 1º lugar `$rankgold` — mais ricos do RPG `$resetrank` — zera o ranking de XP (só dono)
`$bau` `$doar` `$tesouro` — mais RPG: baú, doação de moedas e caça ao tesouro
`$audio` — gera áudio com a voz do Google `$personalidade` — muda a personalidade do bot (só dono: ignorante, normal, feliz)
`$indicacao <ideia>` — indica um comando novo (chega no PV do dono) `$bug <relato>` — relata um bug (chega no PV do dono)
`$apis` — testa as APIs do bot (online/fora do ar) `$mudarapi` — troca a URL de uma API sem mexer no código (só dono)
Responda uma mensagem do bot ou mencione o bot e ele responde com a IA, sem precisar de comando.
`$adddono` `$setprefixo` `$gerarlid` `$addpremium` `$removepremium`
`$antilink hard/soft/grupo/off` — anti-link do grupo (hard apaga e remove, soft só apaga, grupo só link de convite)
`$antiflood on/off` — trava os comandos de quem flooda por 60 segundos
`$bloqueargrupo` `$desbloqueargrupo` — bloqueia/libera o grupo (só dono)
`$addaluguel <dias>` `$delaluguel` `$aluguel` — aluguel do grupo (sistema ligado por padrão: grupo sem aluguel ativo não executa comando, só o dono e o $aluguel; `$aluguel off` desliga o sistema)
`$meme` `$piada` `$conselho` `$clima` `$cep` `$cotacao` `$receita` `$serie`
`$bitcoin` `$ethereum` — cripto em real/dólar (CoinGecko) `$feriado` — próximos feriados do Brasil
`$bola8` `$elogio` `$cantada` `$desculpa` `$tarot` `$sorte` — sorte, frases e cantadas
`$imc` `$idade` `$diaspara` `$base64` `$desbase64` `$hex` `$maiuscula` `$minuscula` `$embaralhar` — cálculos e texto
`$avatar` `$infogrupo` `$listadm` — foto de perfil e informações do grupo

Mande só a palavra `prefixo`, sem `$`, e o bot responde qual é o prefixo dele.
Para editar essa mensagem (só o dono): `$setprefixomsg sua mensagem aqui, use {prefix} onde vai o prefixo`

## Pastas
```
comandos/   # um arquivo por comando, 542 comandos
menus/      # menu principal, jogos, download, rpg, premium, dono, +18, ferramentas, admin
utils/      # cabecalho obrigatorio, banco em JSON, rpg, premium, figurinhas, nsfw
database/   # rpg.json, users.json, premium.json, config.json (JSON, sem banco pago)
```

## APIs 100% grátis
Nenhuma API paga. O bot usa só APIs gratuitas sem chave
(Pollinations — IA e geração de imagem, lyrics.ovh, viacep, wttr.in, Open-Meteo, meme-api, JokeAPI, adviceslip, waifu.pics,
tikwm, yt-search + yt-dlp, iTunes, fxtwitter, is.gd, Catbox, qrserver,
MyMemory, TheMealDB, TVMaze, AwesomeAPI, CoinGecko, Dicionário Aberto, RedGifs, Eporner, nekos.life, Openverse,
catfact.ninja, Spaceflight News, Launch Library, thum.io e outras).

## Figurinha ($s) e ffmpeg
Para criar figurinha o bot precisa do **ffmpeg** no aparelho. O `install.sh`
já instala sozinho no Termux. Se a figurinha não gerar, rode no Termux:

```
pkg install ffmpeg -y
```

Depois manda a foto de novo com `$s`. Sem ffmpeg o bot avisa em vez de
mandar figurinha quebrada.

## Música ($play) e yt-dlp
O `$play` (e `$playvideo`, `$mp3`, `$youtube`) baixa o áudio/vídeo do
YouTube com o **yt-dlp**, que é atualizado sempre e o YouTube não bloqueia
fácil. O `install.sh` já instala sozinho no Termux. Se a música não baixar,
rode no Termux:

```
pkg install yt-dlp -y
```

Sem o yt-dlp o bot usa o plano B (`@distube/ytdl-core`), que funciona
na maioria das vezes, mas pode falhar quando o YouTube muda.

## Figurinha com áudio
Responde um vídeo/GIF com som usando `$figaudio` (o antigo `$s_audio` continua valendo) e a figurinha volta com o som embutido nela. Foto com a legenda `$figaudio` marcando um áudio também funciona.

## Premium
`$premium` mostra se você é Premium. Dono dá com `$addpremium @pessoa`.

## GitHub
Repo: https://github.com/DevM4js/M4-bot-
Perfil: https://github.com/DevM4js
Comando no bot: `$github`
Veja também `COMO-INSTALAR.md` e `GITHUB-PASSO-A-PASSO.md`.

---
© M4 BOT
