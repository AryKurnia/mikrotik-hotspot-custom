#!/usr/bin/env sh
set -eu

# Packaging script lintas shell (sh, bash, zsh — Linux, macOS, Git Bash/WSL)
# Menyalin hanya file produksi siap upload ke folder hotspot/ router MikroTik.
ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
DIST_DIR="$ROOT_DIR/dist"

if [ ! -f "$ROOT_DIR/js/config.js" ]; then
  echo "Error: js/config.js tidak ditemukan!"
  echo "Salin dulu dari template:"
  echo "  cp js/config.example.js js/config.js"
  echo "Lalu sesuaikan data produksi Anda sebelum menjalankan ./pack.sh."
  exit 1
fi

rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR/css" "$DIST_DIR/js" "$DIST_DIR/img" "$DIST_DIR/xml"

# File HTML, JSON, sistem RouterOS, dan favicon di root
for file in \
  login.html \
  alogin.html \
  status.html \
  logout.html \
  error.html \
  radvert.html \
  redirect.html \
  rlogin.html \
  api.json \
  errors.txt \
  md5.js \
  favicon.ico; do
  if [ -f "$ROOT_DIR/$file" ]; then
    cp "$ROOT_DIR/$file" "$DIST_DIR/"
  fi
done

# Folder xml/, css/, dan js/ produksi (tanpa config.example.js)
cp -r "$ROOT_DIR/xml/." "$DIST_DIR/xml/"
cp -r "$ROOT_DIR/css/." "$DIST_DIR/css/"
cp "$ROOT_DIR/js/config.js" "$ROOT_DIR/js/script.js" "$ROOT_DIR/js/errorMap.js" "$DIST_DIR/js/"

# Folder img/ tanpa screenshot/ dan qris-example.svg
for img in "$ROOT_DIR/img/"*; do
  [ -f "$img" ] || continue
  base="$(basename "$img")"
  if [ "$base" = "qris-example.svg" ]; then
    continue
  fi
  cp "$img" "$DIST_DIR/img/"
done

FILE_COUNT="$(find "$DIST_DIR" -type f | wc -l | tr -d ' ')"
TOTAL_SIZE="$(du -sh "$DIST_DIR" | cut -f1)"

echo "Selesai! Paket produksi siap upload ke folder hotspot/ MikroTik:"
echo "  Lokasi : $DIST_DIR"
echo "  File   : $FILE_COUNT file ($TOTAL_SIZE)"
