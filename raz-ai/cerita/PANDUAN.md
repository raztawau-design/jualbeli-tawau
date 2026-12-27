# Cerita harian Raz Ai

Setiap hari tambah satu fail `TAHUN-BULAN-HARI.txt` dengan 20 cerita penuh baharu. Fail lama tidak dipadam atau diubah.

Format (contoh lengkap: `2026-12-27.txt`):

    # jenis|tajuk|A=watak,B=watak|nada
    ayat|tempat|kesan|bunyi|watak dan aksi|syot

- Tempat yang diakhiri `*` ialah waktu malam. Bahagian watak: `A! talk;B sad` (`!` = sedang bercakap), atau `-` jika tiada watak.
- Setiap cerita 9 atau 10 baris, satu ayat pendek setiap baris (bawah 24 perkataan), tanpa `|` dalam ayat.
- Guna perkataan dalam `kosa.json` sahaja. Pilih watak yang sesuai dengan umur dan jantina dalam cerita, dan aksi yang sama dengan ayat.
- Cerita asli, bahasa Melayu biasa, mesra keluarga, ada permulaan, masalah, dan penutup yang mengena. Tiada watak, filem atau orang sebenar yang masih hidup. Fakta sejarah, sains dan agama mesti betul; kalau tidak pasti, tulis cerita rekaan biasa.
- Campur sekurang-kurangnya 12 jenis setiap hari, dan utamakan jenis yang paling sedikit. Jangan ulang idea atau tajuk lama.

Kemudian `python3 semak.py TAHUN-BULAN-HARI.txt`. Ia mendaftar fail itu ke `senarai.json` hanya jika lulus.
