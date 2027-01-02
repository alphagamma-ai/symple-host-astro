---
sourceId: pricing-markup-and-taxes-indonesia
locale: id
---

**Jawaban singkat:** isi harga dasar dengan jumlah yang ingin Anda terima per malam. Lalu tambahkan markup (persentase tambahan) untuk setiap OTA (situs pemesanan online, seperti Airbnb atau Booking.com) agar komisinya tertutup. Pajak diatur terpisah.

SympleHost mengirim harga Anda ditambah markup ke setiap OTA. SympleHost tidak otomatis menambahkan komisi, pajak, atau biaya kebersihan ke harga tersebut.

---

## Siapa yang Mengatur Apa?

| Komponen | Ditambahkan otomatis? | Yang perlu Anda lakukan |
| --- | --- | --- |
| **Komisi OTA** | Tidak. OTA memotongnya dari pembayaran untuk Anda. | Tambahkan **markup** untuk setiap OTA di SympleHost. |
| **Pajak akomodasi daerah (PBJT)** | Jangan berasumsi begitu. Ini tanggung jawab Anda. | Periksa pengaturan pajak di setiap OTA. |
| **Biaya kebersihan dan biaya lain** | Tidak | Atur untuk setiap OTA. |

---

## Contoh: Kamar Rp 350.000 di Airbnb

Anda ingin menerima Rp 350.000 per malam. Dalam contoh ini, biaya layanan tuan rumah Airbnb adalah 15,5%.

| | Tanpa markup | Markup 18,3% |
| --- | --- | --- |
| Harga dasar Anda | Rp 350.000 | Rp 350.000 |
| Harga yang dikirim ke Airbnb | Rp 350.000 | Rp 414.050 |
| Biaya Airbnb (15,5%) | − Rp 54.250 | − Rp 64.178 |
| **Yang Anda terima, sebelum pajak** | **Rp 295.750** | **Rp 349.872** |

Tanpa markup, Anda menerima sekitar Rp 54.000 lebih sedikit per malam dari yang direncanakan.

---

## Hitung Markup Anda

Komisi 15% membutuhkan markup lebih dari 15%, karena OTA memotong komisi dari harga yang sudah dinaikkan.

**Markup % = komisi ÷ (100 − komisi) × 100**

| Komisi OTA | Markup yang diisi |
| --- | --- |
| 3% | 3,1% |
| 15% | 17,6% |
| 15,5% | 18,3% |
| 18% | 22% |
| 20% | 25% |

⚠️ **Penting:** gunakan persentase komisi Anda sendiri, jangan menebak.

- **Airbnb:** sebagian besar tuan rumah dengan skema biaya tunggal membayar 15,5%. Sebagian tuan rumah masih membayar 3%, dan menurut Airbnb, mereka yang memakai software manajemen properti akan beralih ke biaya tunggal pada 9 Maret 2027. Periksa rincian pembayaran terakhir Anda untuk mengetahui persentasenya. Jika sekarang Anda membayar 3%, naikkan markup Airbnb menjadi sekitar 18,3% saat akun Anda beralih ke biaya tunggal.
- **Booking.com dan OTA lain:** gunakan komisi yang tertulis di kontrak Anda.

---

## Isi Markup di SympleHost

1. Klik **Daftar Properti** (di sebagian tampilan tertulis **Daftar**) di menu samping.
2. Klik **Manajer Saluran** di kanan atas.
3. Buka tab **Pemetaan listing**, lalu klik listing Anda.
4. Cari kartu OTA yang ingin diatur, lalu isi persentasenya di kolom **Markup**. Ketik angkanya saja dan gunakan titik untuk desimal, misalnya **18.3**, bukan 18,3.
5. Periksa baris pratinjau. Di sana terlihat harga dasar dan harga per malam di OTA tersebut.
6. Klik **Simpan perubahan**.

![Panel listing dengan kartu Airbnb, kolom Markup, dan baris pratinjau yang menunjukkan harga dasar dan harga akhir per malam](/screenshots/set-channel-markups/03-listing-panel-markup.png)

Ulangi untuk setiap OTA dan setiap listing. Penjelasan lengkap ada di [Cara Mengatur Markup untuk Semua OTA](/platform-guides/set-channel-markups/) (dalam bahasa Inggris).

---

## Atur PBJT (Pajak Akomodasi Daerah)

PBJT adalah pajak daerah atas tamu yang menginap. Tarifnya ditetapkan oleh kabupaten atau kota Anda, maksimal 10%. Menurut Airbnb, tuan rumah bertanggung jawab memungut pajak ini dan menyetorkannya ke kantor pajak daerah (Bapenda).

Ada dua cara menampilkannya kepada tamu:

- **Ditambahkan di atas harga:** tamu melihat pajak sebagai jumlah terpisah. Harga per malam Anda tetap sama.
- **Sudah termasuk dalam harga:** tamu membayar satu harga, dan pajak diambil dari harga itu. Harga Anda perlu lebih tinggi untuk menutupnya.

Tabel markup di atas hanya menutup komisi. Jika pajak sudah termasuk dalam harga Anda, markup itu belum cukup. Tanyakan ke konsultan pajak berapa tambahan yang diperlukan.

Pilih salah satu saja, supaya tamu tidak membayar pajak dua kali.

**Contoh, pajak 10% ditambahkan di atas harga:** harga di Airbnb Rp 414.050. Pajaknya Rp 41.405, jadi tamu membayar Rp 455.455. Sisihkan uang pajaknya, karena itu bukan pendapatan Anda.

### Periksa di Airbnb

1. Di SympleHost, buka **Daftar Properti**, lalu buka properti Anda.
2. Klik **Kelola**, lalu **Pengaturan Airbnb**.
3. Di tab **Harga**, cari bagian **Pajak hunian**.

Di sana Anda bisa melihat pajak yang sudah diatur. Jika Airbnb mengizinkan Anda menambahkan pajak untuk listing tersebut:

1. Klik **Tambah pajak**, lalu pilih **Jenis pajak**.
2. Ubah **Penagihan** menjadi **Persen per reservasi**. Pilihan awalnya adalah **Tetap per malam**, jadi jika Anda mengetik 10 tanpa mengubahnya, artinya Rp 10 per malam, bukan 10%.
3. Isi tarif Anda di **Jumlah**.
4. Di **Berlaku untuk**, centang komponen yang dikenai pajak, misalnya **Harga dasar** dan **Biaya kebersihan**.
5. Centang pernyataan bahwa informasinya benar, lalu simpan.

Pastikan tarif, jenis pajak, dan komponen yang dikenai pajak dengan konsultan pajak sebelum menyimpan.

### Periksa di Booking.com dan OTA Lain

Masuk ke akun OTA Anda dan buka pengaturan pajaknya. Periksa apakah pajak **sudah termasuk** dalam harga atau **ditambahkan** ke harga. Jika ragu, tanyakan ke tim dukungan OTA tersebut.

💡 **Tips:** **Pengaturan** → **Biaya & Pajak** di SympleHost hanya berlaku untuk pemesanan langsung. Pengaturan ini tidak mengubah pajak di Airbnb atau Booking.com.

---

## Daftar Periksa Sebelum Mulai Berjualan

- [ ] Harga dasar saya adalah jumlah yang ingin saya terima per malam
- [ ] Saya tahu komisi setiap OTA
- [ ] Setiap OTA punya markup sendiri
- [ ] Saya sudah memastikan tarif PBJT ke Bapenda atau konsultan pajak
- [ ] Saya tahu apakah pajak sudah termasuk atau ditambahkan di setiap OTA
- [ ] Saya sudah memeriksa satu tanggal di setiap OTA seperti yang dilihat tamu

---

## Pertanyaan Umum

### Apakah saya perlu menghitung harga berbeda untuk setiap OTA?

Tidak. Cukup satu harga dasar di SympleHost, lalu beri setiap OTA markup sendiri.

### Apakah komisi OTA sama dengan pajak?

Tidak. Komisi adalah biaya yang dikenakan OTA kepada Anda atas pemesanan. Pajak adalah uang yang Anda pungut dari tamu dan setorkan ke pemerintah.

### Apakah biaya Airbnb juga dihitung dari biaya kebersihan?

Ya. Airbnb menghitung biayanya dari harga per malam ditambah biaya lain yang Anda kenakan, tetapi tidak dari pajak.

### Mengapa harga yang dilihat tamu berbeda dengan harga di SympleHost?

Harga untuk tamu bisa mencakup markup, pajak, biaya kebersihan, dan diskon yang sedang berjalan di OTA tersebut. Bandingkan tanggal dan jumlah tamu yang sama.

---

Panduan ini adalah informasi umum, bukan nasihat pajak. Aturan pajak berbeda di setiap daerah dan dapat berubah. Pastikan aturan yang berlaku untuk Anda ke Bapenda atau konsultan pajak.

**Sumber:** [Airbnb: informasi pajak untuk tuan rumah di Indonesia](https://www.airbnb.com/help/article/3242), [Airbnb: biaya layanan](https://www.airbnb.com/help/article/1857), [Airbnb: perubahan biaya layanan](https://www.airbnb.com/resources/hosting-homes/a/simplifying-airbnb-service-fees-746). Diperiksa 2 Januari 2027.

## Artikel Terkait

Panduan berikut tersedia dalam bahasa Inggris:

- [Cara Mengatur Markup untuk Semua OTA](/platform-guides/set-channel-markups/)
- [Cara Memeriksa Pengaturan Listing di Setiap OTA](/platform-guides/check-listing-settings-per-ota/)
- [Cara Mengatur Harga dan Aturan Tarif](/platform-guides/set-up-pricing-and-rate-rules/)
- [Cara Mengatur Biaya dan Pajak untuk Pemesanan Langsung](/platform-guides/set-up-fees-and-taxes/)
