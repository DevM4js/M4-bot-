#!/bin/bash
# M4 BOT - ligar o bot
# Se faltar node_modules, instala sozinho antes de ligar (npm install)
echo "🤖 Iniciando M4 BOT..."
[ ! -d node_modules ] && echo "Instalando as bibliotecas (npm install)..." && npm install
[ ! -f .env ] && cp .env.example .env && echo "Arquivo .env criado. Edite com: nano .env" && exit 1
node index.js
