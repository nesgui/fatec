#!/usr/bin/env bash
# Déploie la dernière version de master sur le VPS de production (https://fatec-rdc.com).
# Installé sur le serveur dans /usr/local/bin/fatec-deploy (voir README, « Déploiement automatique »).
#
# Chaque version est construite dans son propre dossier ; le site en ligne n'est touché qu'à la fin,
# en basculant le lien /var/www/fatec. Si le build échoue, rien ne change ; si la nouvelle version
# ne répond pas, on revient à la précédente.
#
# Usage : fatec-deploy          déploie si master a changé
#         fatec-deploy force    reconstruit même si la version en ligne est déjà la dernière
set -euo pipefail

REPO=https://github.com/nesgui/fatec.git
BRANCH=master
RELEASES=/var/www/fatec-releases
CURRENT=/var/www/fatec   # lien symbolique vers la version en ligne : c'est le dossier de PM2
APP=fatec
PORT=3000
KEEP=3                   # versions conservées (pour revenir en arrière à la main)

# Lancé par la clé GitHub Actions (commande forcée), l'argument arrive dans SSH_ORIGINAL_COMMAND.
MODE="${1:-${SSH_ORIGINAL_COMMAND:-}}"

log() { echo "[$(date +%H:%M:%S)] $*"; }

# Un seul déploiement à la fois : le second attend la fin du premier, puis déploie le dernier commit.
exec 9>/var/lock/fatec-deploy.lock
flock -w 1200 9 || { log "Un autre déploiement est bloqué depuis 20 min : abandon."; exit 1; }

if [ -e "$CURRENT" ] && [ ! -L "$CURRENT" ]; then
  log "$CURRENT est un vrai dossier et non un lien : migration à faire d'abord (voir README)."
  exit 1
fi

SHA=$(git ls-remote "$REPO" "refs/heads/$BRANCH" | cut -f1)
[ -n "$SHA" ] || { log "Impossible de lire la branche $BRANCH sur GitHub."; exit 1; }

PREVIOUS=$(readlink -f "$CURRENT" || true)
if [ "$MODE" != "force" ] && [ -n "$PREVIOUS" ] \
   && [ "$(git -C "$PREVIOUS" rev-parse HEAD 2>/dev/null || true)" = "$SHA" ]; then
  log "Déjà en ligne : ${SHA:0:7}. Rien à faire."
  exit 0
fi

DIR="$RELEASES/$(date +%Y%m%d-%H%M%S)-${SHA:0:7}"
mkdir -p "$RELEASES"
log "Nouvelle version ${SHA:0:7} dans $DIR"
git clone -q --depth 1 --branch "$BRANCH" "$REPO" "$DIR"
cd "$DIR"

log "Installation des dépendances (npm ci)"
npm ci --no-audit --no-fund

log "Build"
if ! NEXT_TELEMETRY_DISABLED=1 npm run build; then
  log "ÉCHEC du build : le site reste sur la version précédente."
  cd / && rm -rf "$DIR"
  exit 1
fi

switch_to() {
  ln -sfn "$1" "$CURRENT.tmp"
  mv -Tf "$CURRENT.tmp" "$CURRENT"   # bascule atomique du lien
  pm2 restart "$APP" --update-env >/dev/null
}

healthy() {
  local code
  for _ in $(seq 1 30); do
    code=$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/fr" || true)
    [ "$code" = 200 ] && return 0
    sleep 1
  done
  return 1
}

log "Bascule vers ${SHA:0:7}"
switch_to "$DIR"

if ! healthy; then
  log "ÉCHEC : la nouvelle version ne répond pas sur /fr."
  if [ -n "$PREVIOUS" ] && [ -d "$PREVIOUS" ]; then
    log "Retour à la version précédente : $PREVIOUS"
    switch_to "$PREVIOUS"
  fi
  exit 1
fi

# Ménage : garder les KEEP versions les plus récentes, sans jamais toucher à celle en ligne.
LIVE=$(readlink -f "$CURRENT")
ls -1dt "$RELEASES"/*/ | sed 's:/$::' | tail -n +$((KEEP + 1)) | while read -r old; do
  [ "$old" != "$LIVE" ] && rm -rf "$old"
done

log "En ligne : ${SHA:0:7} ($(git log -1 --format=%s))"
