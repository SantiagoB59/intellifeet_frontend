#!/usr/bin/env bash
# ==========================================================
# IntelliFeet - actualizar frontend en el servidor
#
# Uso normal (nginx sirve /var/www/intellifeet):
#   cd INTELLIFEET_frontend
#   ./deploy/actualizar-frontend.sh
#
# Si nginx ya apunta directamente a dist/intelli_feet:
#   WEB_ROOT="" ./deploy/actualizar-frontend.sh
#
# Si tu carpeta web es otra:
#   WEB_ROOT=/var/www/html/otra-carpeta ./deploy/actualizar-frontend.sh
#
# Variables opcionales:
#   BRANCH=feature/asbuilt-intellifeet
#   WEB_ROOT=/var/www/intellifeet
#   NODE_OPTIONS=--max-old-space-size=4096
# ==========================================================

set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANCH="${BRANCH:-feature/asbuilt-intellifeet}"
WEB_ROOT="${WEB_ROOT-/var/www/intellifeet}"
NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}"

echo "==> Repositorio: $REPO_DIR"
echo "==> Rama: $BRANCH"

cd "$REPO_DIR"

echo "==> Versión de Node:"
node -v
npm -v

echo "==> Actualizando código..."
git fetch origin
git checkout "$BRANCH"
git pull origin "$BRANCH"

echo "==> Instalando dependencias..."
npm ci --include=dev

echo "==> Compilando Angular..."
NODE_OPTIONS="$NODE_OPTIONS" npx ng build --configuration production

if [ -n "$WEB_ROOT" ]; then
  echo "==> Copiando build a $WEB_ROOT ..."
  sudo mkdir -p "$WEB_ROOT"

  if command -v rsync >/dev/null 2>&1; then
    # Sin --delete para no borrar archivos ajenos al build.
    sudo rsync -a "dist/intelli_feet/" "$WEB_ROOT/"
  else
    sudo cp -a "dist/intelli_feet/." "$WEB_ROOT/"
  fi
else
  echo "==> WEB_ROOT vacío: nginx debe apuntar a $REPO_DIR/dist/intelli_feet"
fi

echo "==> Recargando nginx..."
sudo nginx -t
sudo systemctl reload nginx

echo ""
echo "==> Listo. Verifica en:"
echo "    https://intellifleet.sbtechgroup.com/"
