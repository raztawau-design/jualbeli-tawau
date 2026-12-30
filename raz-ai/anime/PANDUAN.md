# Watak anime 3D harian Raz Ai

Setiap hari tambah 2 watak baharu: seorang lelaki dan seorang perempuan. Semua 3D penuh, cantik, asli, mesra keluarga. Watak lama tidak dipadam atau diubah.

## Langkah

1. Tambah dua baris `w(...)` di bahagian BAWAH `watak_anime.py`, di bawah komen tarikh `# ---- TAHUN-BULAN-HARI` (Asia/Kuching). Salin bentuk watak yang ada, kemudian reka rupa baharu.
2. `cd raz-ai/anime && python3 buat.py --semak /folder/sementara`. Ia melukis watak yang belum ada sahaja (kira-kira seminit) dan membuat satu gambar semua gerakan bagi setiap watak.
3. **Lihat gambar itu dengan mata, dan besarkan `diri2`, `nangis2`, `takut2`, `lari` dan `tendang`.** Tolak dan betulkan jika ada: tangan tenggelam dalam muka atau badan, tangan nampak patah, hilang atau terpotong; baju atau seluar bertembung; rambut menutup mata; muka marah semasa sedih; warna pudar atau serabut. Lukis semula dengan `python3 buat.py id --semak ...`. Jika satu watak masih tidak cantik, ganti reka bentuknya. Jangan terbitkan watak yang cacat.
4. `python3 daftar.py` mesti keluar `LULUS`. Ia menulis `../watak-anime.js`; `index.html` tidak perlu diubah.
5. Commit hanya `raz-ai/anime/watak_anime.py`, `raz-ai/watak-anime.js` dan folder `raz-ai/watak/anime-...` yang baharu.

## Peraturan reka bentuk

- Asli sepenuhnya. Jangan tiru rupa, baju, warna atau nama watak terkenal (contoh BoBoiBoy, Naruto, Upin Ipin). Jangan guna nama watak anime terkenal.
- Nama dua perkataan, id `anime-nama-nama` huruf kecil. Kata cerita: nama pertama. Nama pertama tidak boleh sama dengan watak lain.
- Setiap watak ada tema sendiri (angin, bintang, laut, api, hutan, muzik, sukan, chef, juruterbang, silat dan sebagainya). Jangan ulang gabungan rambut, warna dan tema.
- Baju sopan. Skirt sentiasa dengan `seluar` panjang. Tudung boleh: guna `tudung=dict(c=..., pin=...)` dan `rambut=None`.
- Elakkan `pegang` (barang di tangan), `tepi` pada skirt dan baju labuh dengan `seluar`: mudah nampak rosak.
- Baju luar seluar: `longgar=.014` supaya seluar tidak menembusi baju.

## Pilihan yang berguna

- `rambut`: `runcing`, `lembut` (lelaki), `panjang`, `bob`, `ekortinggi`, `ekordua` (perempuan). `rambutc` warna, `rambutc2` satu helai poni lain warna, `rl` panjang, `belah` belahan poni, `ikat` warna pengikat.
- `mata`, `kening`, `kulit=KU[0..4]`, `cermin`, `reben`, `bungatl`, `topi` dan `topic`/`topic2` (lihat `muka.py`), `skaf`, `jubahb` (jubah belakang), `sarung` (sarung tangan), `beg`, `dasi`, `talileher`, `tpinggang`, `but=1`, `stokin`.
- `baju=B(warna, lengan, tengah=, tlebar=, kolar='bulat'|'tinggi'|'kemeja'|'hud', kolarc=, lenganc=, lambang=('bintang'|'hati'|'bulat'|'petir'|'bunga'|'daun', warna))`, `seluar=S(warna, panjang, lipat=)`, `skirt=S(warna, .34, lebar=.10)`.
- umur `'b'` budak, `''` remaja, `'t'` tua.

Enjin perlukan Python 3 dengan numpy dan Pillow, serta gcc. Tiada internet diperlukan.
Setiap watak kira-kira 1.3 MB. GitHub Pages menghadkan laman kepada 1 GB: semak `du -sm --exclude=.git` pada repo, dan beritahu Raz apabila melebihi 800 MB.

Watak dalam `watak-anime.js` masuk sendiri ke arahan Claude melalui `../watak-claude.js`; tiada langkah tambahan.
