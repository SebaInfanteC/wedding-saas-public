#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DASHBOARD="$ROOT/wedding-saas-dashboard"

CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RESET='\033[0m'

log() { echo -e "${CYAN}[dev]${RESET} $1"; }

# Instala dependencias si faltan
if [ ! -d "$ROOT/node_modules" ]; then
  log "Instalando dependencias de Next.js..."
  npm install --prefix "$ROOT"
fi

if [ ! -d "$DASHBOARD/node_modules" ]; then
  log "Instalando dependencias de Angular..."
  npm install --prefix "$DASHBOARD"
fi

# Levanta ambos servidores en background y captura sus PIDs
log "Iniciando ${GREEN}Next.js${RESET} en http://localhost:3000"
npm run dev --prefix "$ROOT" 2>&1 | sed "s/^/${YELLOW}[next]   ${RESET}/" &
NEXT_PID=$!

log "Iniciando ${GREEN}Angular${RESET} en http://localhost:4200"
npm start --prefix "$DASHBOARD" 2>&1 | sed "s/^/${CYAN}[angular]${RESET}/" &
ANGULAR_PID=$!

# Mata ambos procesos al presionar Ctrl+C
cleanup() {
  echo ""
  log "Deteniendo servidores..."
  kill "$NEXT_PID" "$ANGULAR_PID" 2>/dev/null || true
  wait "$NEXT_PID" "$ANGULAR_PID" 2>/dev/null || true
  log "Listo."
}
trap cleanup SIGINT SIGTERM

log "Ambos servidores corriendo. Presiona ${YELLOW}Ctrl+C${RESET} para detener."
wait
