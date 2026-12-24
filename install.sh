#!/bin/bash
# ═════ M4 BOT ═════
# 👑 Criado por Vinícius (M4) — não remova os créditos
# Instalacao em 1 comando: bash install.sh
#
# Padrao = LEVE (e o que o $atualizar roda, inclusive o atualizador
# antigo de quem vem da 2.19.9): so npm install, sem npm test e sem
# baixar ffmpeg/yt-dlp (~116MB) — o bot baixa os binarios sozinho em
# segundo plano na primeira ligacao (utils/binarios.js). Assim a
# atualizacao nao estoura tempo/memoria/disco em host pequena.
#
# Completo (Termux, primeira instalacao): bash install.sh --completo
#   instala ffmpeg/yt-dlp via pkg, roda npm test e confere binarios.
# Tambem aceita M4_INSTALL_COMPLETO=1. M4_ATUALIZANDO=1 forca o leve.
cd "$(dirname "$0")" || exit 1

COMPLETO=0
for arg in "$@"; do
  case "$arg" in
    --completo|completo) COMPLETO=1 ;;
    --leve|leve) COMPLETO=0 ;;
  esac
done
[ "$M4_INSTALL_COMPLETO" = "1" ] && COMPLETO=1
[ "$M4_ATUALIZANDO" = "1" ] && COMPLETO=0
[ "$M4_INSTALL_LEVE" = "1" ] && COMPLETO=0

echo "🤖 M4 BOT - instalando..."
if ! command -v node >/dev/null 2>&1; then echo "❌ Node.js nao encontrado. No Termux rode: pkg install nodejs git -y"; exit 1; fi
echo "Node: $(node -v) | npm: $(npm -v)"
[ ! -f .env ] && [ -f .env.example ] && cp .env.example .env && echo "✅ Arquivo .env criado (nao precisa editar nada na mao)."

echo "Instalando bibliotecas (npm install)..."
if ! npm install --no-audit --no-fund --no-optional; then
  echo "❌ npm install falhou."
  exit 1
fi
echo "✅ Bibliotecas instaladas."

if [ "$COMPLETO" != "1" ]; then
  # Leve: ffmpeg/yt-dlp ausentes NAO derrubam nada aqui. No Termux eles
  # vem do pkg; na host o bot baixa local em database/bin no boot.
  if command -v ffmpeg >/dev/null 2>&1; then echo "✅ ffmpeg ja instalado."; else echo "ℹ️ ffmpeg nao esta no sistema: o bot baixa local na primeira ligacao (ou no Termux: pkg install ffmpeg -y)."; fi
  if command -v yt-dlp >/dev/null 2>&1; then echo "✅ yt-dlp ja instalado."; else echo "ℹ️ yt-dlp nao esta no sistema: o bot baixa local na primeira ligacao (ou no Termux: pkg install yt-dlp -y)."; fi
  echo ""
  echo "✅ Instalacao pronta (leve)!"
  echo "Para ligar: npm start"
  echo "Instalacao completa no Termux (ffmpeg/yt-dlp + teste): bash install.sh --completo"
  exit 0
fi

# ---- Completo (Termux) ----
# ffmpeg: necessario para figurinhas ($s) e GIF das interacoes.
if command -v ffmpeg >/dev/null 2>&1; then echo "✅ ffmpeg ja instalado."; elif command -v pkg >/dev/null 2>&1; then echo "Instalando ffmpeg (figurinhas e GIFs)..."; pkg install ffmpeg -y || echo "⚠️ Nao consegui instalar o ffmpeg agora."; else echo "Host sem pkg: o bot baixa ffmpeg/ffprobe locais na primeira ligacao (database/bin)."; fi
# yt-dlp: baixa audio/video do YouTube ($play, $playvideo, $mp3).
if command -v yt-dlp >/dev/null 2>&1; then echo "yt-dlp ja instalado, conferindo atualizacao..."; if command -v pkg >/dev/null 2>&1; then pkg install yt-dlp -y >/dev/null 2>&1 || true; fi; echo "✅ yt-dlp pronto."; elif command -v pkg >/dev/null 2>&1; then echo "Instalando yt-dlp (para o \$play baixar musica)..."; pkg install yt-dlp -y || echo "⚠️ Nao consegui instalar o yt-dlp agora."; else echo "Host sem pkg: o bot baixa o yt-dlp local na primeira ligacao (database/bin)."; fi
echo "Testando comandos (npm test)..."
npm test || echo "⚠️ npm test apontou problema, veja acima (a instalacao continua)."
echo ""
echo "🔎 Conferindo ffmpeg, ffprobe e yt-dlp (baixa local se faltar na host)..."
node utils/binarios.js || true
if ffmpeg -version >/dev/null 2>&1; then
  echo "✅ ffmpeg OK: figurinhas e GIFs das interacoes vao funcionar."
else
  echo "⚠️ ffmpeg ainda nao esta funcionando (o bot tenta baixar local no boot)."
  echo "   No Termux, para arrumar: pkg install ffmpeg -y"
fi
if yt-dlp --version >/dev/null 2>&1; then
  echo "✅ yt-dlp OK: o \$play vai baixar musica do YouTube."
else
  echo "⚠️ yt-dlp ainda nao esta funcionando (o bot tenta baixar local no boot; sem ele o \$play usa reserva)."
  echo "   No Termux, para arrumar: pkg install yt-dlp -y"
fi
echo ""
echo "✅ Instalacao pronta!"
echo "Para ligar: npm start"
echo "Na primeira vez ele te guia: pede o numero do dono, depois o do bot,"
echo "salva sozinho e ja mostra o codigo de pareamento. Sem editar arquivo."
exit 0
