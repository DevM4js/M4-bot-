#!/bin/bash
# M4 BOT - instalacao em 1 comando: bash install.sh
# Faz tudo sozinho: instala dependencias, cria o .env e testa os comandos.
set -e
cd "$(dirname "$0")"
echo "🤖 M4 BOT - instalando..."
if ! command -v node >/dev/null 2>&1; then echo "❌ Node.js nao encontrado. No Termux rode: pkg install nodejs git -y"; exit 1; fi
echo "Node: $(node -v) | npm: $(npm -v)"
[ ! -f .env ] && cp .env.example .env && echo "✅ Arquivo .env criado (nao precisa editar nada na mao)."
echo "Instalando bibliotecas (npm install --no-optional)..."
npm install --no-audit --no-fund --no-optional
# ffmpeg: necessario para figurinhas ($s) e para o GIF das interacoes
# abrir de verdade (o bot converte o GIF para MP4 com ele).
# No Termux instala com pkg; se falhar, segue sem ele (o bot avisa).
if command -v ffmpeg >/dev/null 2>&1; then echo "✅ ffmpeg ja instalado."; elif command -v pkg >/dev/null 2>&1; then echo "Instalando ffmpeg (figurinhas e GIFs)..."; pkg install ffmpeg -y || echo "⚠️ Nao consegui instalar o ffmpeg agora."; else echo "Host sem pkg: o bot baixa ffmpeg/ffprobe locais na primeira ligacao (database/bin)."; fi
# yt-dlp: baixa o audio/video do YouTube ($play, $playvideo, $mp3, $youtube).
# No Termux instala com pkg; se falhar, o bot usa o plano B (@distube/ytdl-core).
if command -v yt-dlp >/dev/null 2>&1; then echo "yt-dlp ja instalado, conferindo atualizacao..."; if command -v pkg >/dev/null 2>&1; then pkg install yt-dlp -y >/dev/null 2>&1 || true; fi; echo "✅ yt-dlp pronto."; elif command -v pkg >/dev/null 2>&1; then echo "Instalando yt-dlp (para o \$play baixar musica)..."; pkg install yt-dlp -y || echo "⚠️ Nao consegui instalar o yt-dlp agora."; else echo "Host sem pkg: o bot baixa o yt-dlp local na primeira ligacao (database/bin)."; fi
echo "Testando comandos (npm test)..."
npm test
echo ""
echo "🔎 Conferindo ffmpeg, ffprobe e yt-dlp (baixa local se faltar na host)..."
node utils/binarios.js || true
if ffmpeg -version >/dev/null 2>&1; then
  echo "✅ ffmpeg OK: figurinhas e GIFs das interacoes vao funcionar."
else
  echo "❌ ffmpeg NAO esta funcionando!"
  echo "   Sem ele, figurinha nao gera e o GIF das interacoes nao abre."
  echo "   Para arrumar, rode este comando e depois bash install.sh de novo:"
  echo "   pkg install ffmpeg -y"
fi
if yt-dlp --version >/dev/null 2>&1; then
  echo "✅ yt-dlp OK: o \$play vai baixar musica do YouTube."
else
  echo "❌ yt-dlp NAO esta funcionando!"
  echo "   Sem ele, o \$play usa o plano B, que e mais fraco."
  echo "   Para arrumar, rode este comando e depois bash install.sh de novo:"
  echo "   pkg install yt-dlp -y"
fi
echo ""
echo "✅ Instalacao pronta!"
echo "Para ligar: npm start"
echo "Na primeira vez ele te guia: pede o numero do dono, depois o do bot,"
echo "salva sozinho e ja mostra o codigo de pareamento. Sem editar arquivo."
