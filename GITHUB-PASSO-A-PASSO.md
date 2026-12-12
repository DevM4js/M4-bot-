# Como colocar o M4 BOT no GitHub

O Muse nao consegue criar o repositorio sozinho pelo app do GitHub (erro 403).
Crie voce, que leva 1 minuto, e depois o Muse envia os arquivos.

## 1. Criar o repositorio
1. Abra https://github.com/new
2. Nome do repositorio: `m4-bot`
3. Marque **Public** (ou Private, se preferir)
4. NAO marque "Add a README file"
5. Clique em **Create repository**

## 2. Dar acesso ao Muse
1. Abra https://github.com/apps/meta-muse-ai/installations/new
2. Escolha a conta **DevM4js**
3. Em "Repository access", escolha **Only select repositories** e marque `m4-bot`
   (ou "All repositories", se preferir)
4. Clique em **Install / Save**

## 3. Avisar o Muse
Volte aqui e diga: "criei o repo m4-bot".
O Muse vai enviar todos os arquivos para la.

## O que NAO vai para o GitHub
- `.env` (tem seu numero de dono e de bot)
- `session/` (login do WhatsApp)
- `node_modules/`
- Fotos de bem-vindo em `database/bemvindo_fotos/`

Seu numero so aparece na marca d'agua quando o bot esta rodando,
porque ele vem do `.env` local, nao do codigo no GitHub.
