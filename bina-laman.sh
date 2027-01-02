#!/bin/sh
# Bina laman Raz Ai untuk Cloudflare Pages: hanya raz-ai, ahli dan muat-turun. Apps lain dalam repo ini tidak disalin.
# Tetapan Cloudflare: Build command = sh bina-laman.sh , Output directory = laman , pemboleh ubah LAMAN = alamat baharu (contoh https://nama.pages.dev)
set -eu
LAMAN="${LAMAN:-${CF_PAGES_URL:-}}"; LAMAN="${LAMAN%/}"
case "$LAMAN" in https://*) ;; *) echo "LAMAN belum ditetapkan"; exit 1;; esac
rm -rf laman; mkdir laman; cp -R raz-ai ahli muat-turun laman/
for f in laman/raz-ai/index.html laman/ahli/index.html laman/muat-turun/index.html; do
  sed "s#https://raztawau-design.github.io/jualbeli-tawau#$LAMAN#g" "$f" > "$f.t"; mv "$f.t" "$f"; done
sed 's#"id": "/jualbeli-tawau/raz-ai/"#"id": "/raz-ai/"#' laman/raz-ai/manifest.webmanifest > laman/m.t; mv laman/m.t laman/raz-ai/manifest.webmanifest
printf '/ /ahli/ 302\n' > laman/_redirects
n=$(find laman -type f | wc -l); [ "$n" -lt 20000 ] || { echo "Terlalu banyak fail: $n"; exit 1; }
[ -z "$(find laman -type f -size +25000k)" ] || { echo "Ada fail melebihi 25 MB"; exit 1; }
echo "Siap: $n fail"
