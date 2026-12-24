# Como instalar o M4 BOT — passo a passo simples

Siga na ordem, do começo ao fim. Cada passo tem o comando para copiar
e colar e uma explicação curta do que ele faz.

## O que você precisa
- Um celular Android com Termux (veja o Passo 1) ou um PC
- Um número de WhatsApp para o bot (de preferência um número secundário)
- O seu número, que é o número do dono, para suporte

---

## Passo 1 — Instalar o Termux (só na primeira vez)

**Não baixe o Termux da Play Store.** A versão da Play Store é velha,
não recebe atualização e dá erro ao instalar o bot.

Baixe da **F-Droid**, que é a loja oficial do Termux.
("7droid" que você ouviu falar é a **F-Droid**.)

1. No Chrome do celular, abra **f-droid.org**
2. Toque em **Download F-Droid** e instale o aplicativo F-Droid.
   Se o celular perguntar, permita instalar de fonte desconhecida.
3. Abra o F-Droid, espere ele carregar, pesquise **Termux**
   e toque em **Instalar**.

Sem o aplicativo F-Droid, também dá para baixar o Termux direto:
abra **f-droid.org/en/packages/com.termux/** e toque em **Download APK**,
depois abra o arquivo baixado e toque em **Instalar**.

**Atenção:** se você já tem o Termux da Play Store instalado,
desinstale ele primeiro. As duas versões não funcionam juntas.

Depois de instalar, abra o Termux e espere ele terminar de preparar
o sistema na primeira vez.

---

## Passo 2 — Instalar o Node.js e o Git (só na primeira vez)

Cole isso no Termux e aperte Enter:
```
pkg update -y && pkg install nodejs git -y
```

O que isso faz:
- `pkg update` atualiza a lista de pacotes
- `pkg install nodejs git` instala o Node.js (para rodar o bot)
  e o Git (para baixar o bot)

Se pedir confirmação no meio, aperte `Y` e Enter.

---

## Passo 3 — Baixar o bot

### Jeito 1 — Pelo zip (recomendado)

1. Baixe o arquivo **m4-bot.zip** no celular (ele vai para a pasta Downloads).
2. No Termux, rode uma vez só, para liberar o acesso aos Downloads:
```
termux-setup-storage
```
Permita o acesso quando o Android perguntar.
3. Copie o zip e extraia:
```
cp ~/storage/downloads/m4-bot.zip ~
cd ~
unzip -o m4-bot.zip
cd m4-bot
```

### Jeito 2 — Pelo GitHub (se o repositório estiver no ar)

Cole isso no Termux e aperte Enter:
```
git clone https://github.com/DevM4js/M4-bot-.git M4-bot
```

O que isso faz: baixa todos os arquivos do bot do GitHub
e cria uma pasta chamada `M4-bot`.

Depois entre na pasta:
```
cd M4-bot
```

---

## Passo 4 — Instalar tudo em 1 comando

Cole isso dentro da pasta `M4-bot`:
```
bash install.sh --completo
```

O que isso faz: instala as bibliotecas do bot, ffmpeg e yt-dlp, cria o
arquivo `.env` se ele não existir, e testa os comandos com `npm test`.
(Sem `--completo` ele só instala as bibliotecas — é o modo leve que o
`$atualizar` usa; ffmpeg/yt-dlp o bot baixa sozinho ao ligar.)

Espere terminar. Se aparecer no final:
```
10 ok, 0 com erro
```
está pronto. Se der erro aqui, veja a seção **Se der erro** no final.

---

## Passo 5 — Ligar o bot (ele te guia sozinho)

Cole isso:
```
npm start
```

Na **primeira vez**, o bot guia você no terminal, passo a passo.
Você **não precisa editar nenhum arquivo na mão**:

```
👋 Primeira vez por aqui? Vou te guiar, e rapidinho.
   Sao so 2 numeros. Eles ficam salvos so no seu aparelho (.env).

PASSO 1 de 2 — Seu numero (o DONO do bot)
   Digite o numero do DONO (ex: 4199999999):
PASSO 2 de 2 — Numero do BOT
   Digite o numero do BOT (ex: 4199999999):
```

1. Digite **o seu número** (o dono) e aperte Enter.
2. Digite **o número do bot** (o WhatsApp que vai virar o bot;
   pode ser o seu mesmo ou outro número) e aperte Enter.
   Pode digitar curto, só com DDD (ex: `4199999999`), que o bot
   completa o `55` sozinho. Se digitar só o número (ex: `99999999`),
   ele pergunta o DDD.
3. Ele pergunta como conectar. Só aperte **Enter** (código de
   pareamento, o jeito certo com um celular só).

Os dois números são gravados sozinhos no arquivo `.env` do seu
aparelho. Nas próximas vezes ele não pergunta mais nada.

Vai aparecer um código no terminal, tipo:
```
CODIGO DE PAREAMENTO: ABCD-1234
```

Agora, **sem fechar o Termux**, pegue o celular com o WhatsApp
**do número do bot** e faça:
**Configurações > Aparelhos conectados > Conectar com número de telefone**
e digite o código que apareceu no terminal.

Use o código **que apareceu por último** e digite **na hora**:
o código expira rápido.

Quando conectar, vai aparecer:
```
✅ M4 BOT conectado! Digite $menu
```

---

## Passo 6 — Testar

No WhatsApp, mande:
```
$menu
```

Se aparecer o menu do M4 BOT, deu certo.

Teste também:
```
$ping
prefixo
```
A palavra `prefixo`, sem `$`, faz o bot responder qual é o prefixo dele.

---

## Passo 7 — Ligar de novo, nos outros dias

Toda vez que quiser ligar o bot, é só entrar na pasta e ligar.
Pelo zip a pasta é `m4-bot`; pelo GitHub é `M4-bot`:
```
cd ~/m4-bot
npm start
```

Se o Termux fechou ou o celular reiniciou, faça os dois comandos
acima de novo. O bot não precisa de código novo: depois de conectado
a primeira vez, ele já lembra a sessão.

Se ele pedir código de novo, é porque a sessão foi apagada
(pasta `session` removida) ou o WhatsApp deslogou o aparelho.
Aí é só repetir o Passo 5.

---

## Passo 8 — Atualizar o bot

### Pelo zip (recomendado)

Baixe o zip novo e extraia por cima da pasta. O seu `.env` e a
sessão não são apagados, porque não vêm no zip:
```
cp ~/storage/downloads/m4-bot.zip ~
cd ~
unzip -o m4-bot.zip
cd m4-bot
bash install.sh
npm start
```

### Pelo GitHub (se o repositório estiver no ar)

Quando sair uma versão nova no GitHub:
```
cd M4-bot
git pull
npm install --omit=optional
npm start
```

O que isso faz:
- `git pull` baixa as novidades
- `npm install --omit=optional` atualiza as bibliotecas
- `npm start` liga de novo

Se o `git pull` der erro falando de `package-lock.json`,
rode antes:
```
rm package-lock.json
git pull
```

---

## O arquivo `.env` (só o número do dono)

O `bash install.sh` já cria o `.env` para você.
Ele fica só no seu celular, não vai para o GitHub.

Exemplo de como fica:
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
  Troque `55xxxxxxxxxxx` pelo seu número com DDI.
- `BOT_NUMBER` = o número do bot. Pode deixar vazio:
  o bot pergunta esse número no terminal quando você escolhe a opção `2`.

Não coloque o número do bot no GitHub. Ele só fica no seu `.env`.

---

## Se der erro

### `CANNOT LINK EXECUTABLE "node": cannot locate symbol "_ZNSt6__ndk113__hash_memoryEPKvm"`
O Node.js está mais novo que as bibliotecas do Termux. Atualize tudo:
```
pkg update -y && pkg upgrade -y
pkg install nodejs -y
node -v
```
Se o `node -v` mostrar a versão (por exemplo `v22.x.x`), rode `npm start` de novo.
Se continuar o erro, o Termux é a versão velha da Play Store:
desinstale o Termux e instale da F-Droid (veja o Passo 1),
depois refaça do Passo 2.

### `git: command not found`
Faltou instalar o Git. Rode:
```
pkg install git -y
```

### `node: command not found`
Faltou instalar o Node.js. Rode:
```
pkg install nodejs -y
```

### `Cannot find module 'qrcode-terminal'`
O `npm install` não foi rodado, ou não terminou. Rode dentro da pasta `M4-bot`:
```
npm install
npm start
```
Sem o `qrcode-terminal` o bot não quebra: ele avisa em português
e usa o código de pareamento (opção 2).

### `npm install` falhou com `EALLOWGIT` / `Fetching packages of type "git" have been disabled`
O npm novo (que vem com o Node 26) bloqueia pacotes que vêm do Git.
Na versão 2.2.1 isso já está corrigido: o Baileys foi atualizado
e não usa mais pacote do Git. Se você ainda está na versão antiga,
rode dentro da pasta `M4-bot`:
```
npm install --omit=optional --allow-git=all
```
Depois `npm start`. Ou atualize o bot com `git pull` e rode
`npm install --omit=optional` de novo.

### `npm install` falhou com `ECONNABORTED`
A internet cortou no meio do download. Rode de novo:
```
npm install --omit=optional
```
Se repetir, troca de Wi-Fi para dados móveis, ou vice-versa.

### `npm install` com erro de `sharp` / `wa-sticker-formatter`
O `wa-sticker-formatter` é opcional e não quebra a instalação.
Rode:
```
npm install --omit=optional
npm start
```
A figurinha funciona com o ffmpeg, mesmo sem o wa-sticker-formatter.

### A figurinha ($s) não gera
A figurinha precisa do **ffmpeg** no aparelho. Instala com:
```
pkg install ffmpeg -y
```
Depois manda a foto de novo com `$s`. Se o bot disser que falta o
conversor, é só instalar o ffmpeg que resolve.

### Código de pareamento não aparece
Deixa o bot ligado esperando. Ele tenta conectar sozinho
e o código aparece quando a conexão estiver pronta.
Pode demorar uns segundos. Não aperte Ctrl+C no meio.

### Código de pareamento sempre dá errado
Confira 3 coisas:
1. O código é o **último** que apareceu no terminal.
2. Você digitou no WhatsApp **do número do bot**, não do dono.
3. O bot continua ligado no Termux, sem ter fechado.
Se fechar o bot, o código morre e precisa ligar de novo.

### `git pull` dá erro de `package-lock.json`
Rode antes do pull:
```
rm package-lock.json
git pull
```

---

## Instalar no PC

É igual, só muda que você usa o terminal do PC.
Instale o Node.js e o Git no PC, depois:
```
git clone https://github.com/DevM4js/M4-bot-.git M4-bot
cd M4-bot
bash install.sh
npm start
```
No PC você pode usar a opção `1` (QR Code), porque o QR aparece
na tela do computador e você escaneia com o celular.
