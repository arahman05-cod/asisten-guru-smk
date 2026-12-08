    // =========================================================================
    // 1. DATABASE KONSTANTA KURIKULUM NASIONAL 2026 & PEMBELAJARAN MENDALAM
    // =========================================================================
    const GRADUATE_DIMENSIONS = [
      { id: 'keimanan', label: 'Keimanan', desc: 'Beriman, bertakwa kepada Tuhan YME, dan berakhlak mulia' },
      { id: 'kewargaan', label: 'Kewargaan', desc: 'Berkebinekaan global dan peduli lingkungan sosial' },
      { id: 'penalaran_kritis', label: 'Penalaran Kritis', desc: 'Mampu menganalisis masalah berbasis data dan bukti objektif' },
      { id: 'kreativitas', label: 'Kreativitas', desc: 'Menghasilkan gagasan dan karya inovatif yang solutif' },
      { id: 'kolaborasi', label: 'Kolaborasi', desc: 'Bergotong royong secara efektif dan empatik dalam tim' },
      { id: 'kemandirian', label: 'Kemandirian', desc: 'Bertanggung jawab atas proses dan hasil belajarnya sendiri' },
      { id: 'kesehatan', label: 'Kesehatan', desc: 'Menjaga kesehatan fisik, mental, dan keselamatan kerja (K3)' },
      { id: 'komunikasi', label: 'Komunikasi', desc: 'Menyampaikan ide dan argumen secara runtut serta persuasif' },
    ];

    const DEEP_PRINCIPLES = [
      { id: 'berkesadaran', label: 'Berkesadaran (Mindful)' },
      { id: 'bermakna', label: 'Bermakna (Meaningful)' },
      { id: 'menggembirakan', label: 'Menggembirakan (Joyful)' },
    ];

    const PEDAGOGICAL_MODELS = [
      'Problem-Based Learning (PBL)',
      'Project-Based Learning (PjBL)',
      'Discovery / Inquiry Learning',
      'Teaching Factory (TEFA) SMK',
      'Contextual Teaching and Learning (CTL)',
    ];

    const DEFAULT_MASTER = {
      username: 'smkfania2009',
      password: '10051988',
      nama: 'Administrator Kurikulum',
      sekolah: 'SMKS KESEHATAN FANIA SALSABILA KOTA JAMBI',
      kepalaSekolah: 'ARVANDI, S.Kep., Gr.',
      wksKurikulum: 'Zulfahmi, S.Pd.',
      tahunAjaran: '2026/2027',
    };

    // Helper: Hitung otomatis alokasi menit per pertemuan dari string alokasiWaktu (misal "4 x 45 Menit")
    function computeTimeBreakdown(alokasiWaktu, totalPertemuan) {
      const match = String(alokasiWaktu).match(/(\d+)\s*[x×*]\s*(\d+)/i);
      let totalMenitKeseluruhan = 180;
      if (match) {
        totalMenitKeseluruhan = Number(match[1]) * Number(match[2]);
      } else {
        const singleNum = String(alokasiWaktu).match(/(\d+)\s*menit/i);
        if (singleNum) totalMenitKeseluruhan = Number(singleNum[1]);
      }
      const perPertemuan = Math.max(45, Math.round(totalMenitKeseluruhan / Math.max(1, totalPertemuan)));
      const awal = Math.max(10, Math.round(perPertemuan * 0.15));
      const penutup = Math.max(10, Math.round(perPertemuan * 0.15));
      const inti = Math.max(25, perPertemuan - awal - penutup);
      const memahami = Math.round(inti * 0.3);
      const mengaplikasi = Math.round(inti * 0.45);
      const merefleksi = Math.max(5, inti - memahami - mengaplikasi);
      return { perPertemuan, awal, inti, penutup, memahami, mengaplikasi, merefleksi };
    }

    // Helper: Bangun LKPD, Soal PG, Kisi-Kisi & Kunci Jawaban Dinamis sesuai Mapel & Topik Guru
    function buildDynamicLKPDAndBankSoal(mapel, topik, konteksLokal, kompetensiAwal) {
      const mLower = `${mapel} ${topik}`.toLowerCase();
      const isKKA =
        mLower.includes('koding') ||
        mLower.includes('kecerdasan artifisial') ||
        mLower.includes('excel') ||
        mLower.includes('cell') ||
        mLower.includes('spreadsheet') ||
        mLower.includes('informatika');

      if (isKKA) {
        return {
          judulLKPD: `Simulasi Pengolahan Data & Komputasi: ${topik}`,
          ringkasanMateri: `1. Kolom (Column) ditandai huruf kapital (A, B, C...) dan Baris (Row) ditandai angka (1, 2, 3...).\n2. Alamat Cell ditulis mendahulukan huruf kolom diikuti nomor baris (contoh: C4).\n3. Rumus dinamis wajib diawali tanda sama dengan (=) dengan operator standar (+, -, *, /) serta fungsi agregat (SUM, AVERAGE, MIN, MAX, COUNT) dan referensi absolut ($).`,
          tabelStudiKasus: {
            caption: 'Tabel Referensi: Simulasi Transaksi Kasir Digital & Data Sensor',
            headers: ['Baris \\ Kolom', 'A (No)', 'B (Item)', 'C (Harga/Nilai)', 'D (Qty)', 'E (Potongan)', 'F (Total)'],
            rows: [
              ['3', '1', 'Paket Data Sensor A', '10000', '3', '2000', '=C3*D3-E3'],
              ['4', '2', 'Modul Mikrokontroler', '15000', '2', '3000', '=C4*D4-E4'],
              ['5', '3', 'Kabel Jumper Set', '5000', '4', '0', '=C5*D5-E5'],
            ],
          },
          aktivitas1: [
            { no: 1, soal: `Identifikasi posisi koordinat alamat cell yang menyimpan nilai data '15000' pada tabel referensi di atas!`, kunci: 'C4 (Perpotongan Kolom C dan Baris 4)', skor: 4 },
            { no: 2, soal: `Tuliskan sintaksis rumus manual dinamis pada cell F3 untuk menghitung Total = (Harga × Qty) - Potongan!`, kunci: '=C3*D3-E3', skor: 4 },
            { no: 3, soal: `Tuliskan rumus fungsi agregat pada cell F6 untuk menjumlahkan seluruh total transaksi dari F3 sampai F5!`, kunci: '=SUM(F3:F5)', skor: 4 },
            { no: 4, soal: `Jelaskan mengapa penggunaan referensi sel (=C3*D3-E3) lebih unggul dibanding menulis angka konstan (=10000*3-2000)!`, kunci: 'Karena hasil otomatis terhitung ulang saat nilai input berubah tanpa mengedit rumus.', skor: 4 },
            { no: 5, soal: `Apa fungsi simbol tanda dolar ($E$1) ketika rumus disalin ke baris di bawahnya?`, kunci: 'Mengunci alamat sel (referensi absolut) agar tidak bergeser saat disalin.', skor: 4 },
          ],
          aktivitas2PG: [
            {
              no: 1,
              tanya: `Setiap penulisan rumus komputasi pada lembar kerja pengolah angka wajib diawali dengan karakter simbol ....`,
              opsi: ['A. Tanda pagar (#)', 'B. Tanda sama dengan (=)', 'C. Tanda bintang (*)', 'D. Tanda titik dua (:)', 'E. Tanda petik (")'],
              kunci: 'B',
              bahas: 'Simbol (=) menandai bahwa isi sel adalah ekspresi rumus yang harus dievaluasi komputer.',
            },
            {
              no: 2,
              tanya: `Apabila rumus =C4*D4-E4 dieksekusi berdasarkan data baris ke-4 tabel referensi (Harga 15000, Qty 2, Potongan 3000), maka nilai keluarannya adalah ....`,
              opsi: ['A. 24.000', 'B. 27.000', 'C. 30.000', 'D. 33.000', 'E. 12.000'],
              kunci: 'B',
              bahas: '(15.000 × 2) - 3.000 = 30.000 - 3.000 = 27.000.',
            },
            {
              no: 3,
              tanya: `Fungsi agregat yang digunakan untuk menghitung nilai rata-rata dari sekumpulan data numerik pada rentang G2:G20 adalah ....`,
              opsi: ['A. =SUM(G2:G20)', 'B. =COUNT(G2:G20)', 'C. =AVERAGE(G2:G20)', 'D. =MAX(G2:G20)', 'E. =MIN(G2:G20)'],
              kunci: 'C',
              bahas: 'AVERAGE menghitung rata-rata aritmetika sel numerik dalam rentang.',
            },
            {
              no: 4,
              tanya: `Mengapa penulisan =C5*D5 tanpa menyertakan pengurangan sel diskon E5 dinilai kurang tepat secara logika pemrograman meskipun kebetulan bernilai 0?`,
              opsi: [
                'A. Karena struktur algoritma menjadi tidak dinamis jika suatu saat nilai diskon E5 diisi angka',
                'B. Karena tanda bintang tidak valid untuk perkalian',
                'C. Karena baris ke-5 tidak boleh dikalikan',
                'D. Karena menghasilkan pesan galat #DIV/0!',
                'E. Karena harus menggunakan tanda kurung siku',
              ],
              kunci: 'A',
              bahas: 'Algoritma harus mencakup seluruh variabel sel agar adaptif saat data berubah.',
            },
            {
              no: 5,
              tanya: `Dalam konteks persiapan dataset Kecerdasan Artifisial (AI), tahapan membersihkan sel yang berisi teks salah ketik agar tidak memicu galat #VALUE! disebut ....`,
              opsi: ['A. Overfitting', 'B. Data Cleaning', 'C. Hardware Rendering', 'D. Cloud Hosting', 'E. Compiler Error'],
              kunci: 'B',
              bahas: 'Data cleaning memastikan tipe data bersih dan konsisten sebelum diproses model.',
            },
          ],
        };
      }

      // Template Dinamis Adaptif untuk Semua Mata Pelajaran Umum & Vokasi/Kejuruan
      return {
        judulLKPD: `Eksplorasi Studi Kasus & Penerapan Prosedural: ${topik}`,
        ringkasanMateri: `1. Konsep Inti ${topik}: Pemahaman prinsip dasar, standar operasional, dan landasan prosedural pada mata pelajaran ${mapel}.\n2. Kontekstualisasi Lapangan: Penerapan ${topik} pada situasi nyata di ${konteksLokal}.\n3. Pengendalian Mutu & Keselamatan: Identifikasi potensi kendala teknis serta langkah mitigasi/solusi terukur sesuai standar profesi.`,
        tabelStudiKasus: {
          caption: `Tabel Observasi & Analisis Studi Kasus — ${topik} (${konteksLokal})`,
          headers: ['Tahap Kerja', 'Aspek yang Diamati', 'Standar Prosedur Ideal', 'Temuan Kasus Lapangan', 'Rekomendasi Solusi'],
          rows: [
            ['1. Persiapan', `Kesiapan alat, bahan, & prasyarat (${kompetensiAwal})`, 'Lengkap, terverifikasi, dan sesuai SOP', 'Ditemukan ketidaksesuaian persiapan awal', 'Pengecekan daftar tilik sebelum memulai'],
            ['2. Pelaksanaan', `Implementasi inti prosedur ${topik}`, 'Urutan langkah sistematis, presisi, & aman', 'Terjadi hambatan teknis pada tahap tengah', 'Evaluasi ulang alur kerja & koreksi terukur'],
            ['3. Evaluasi', `Verifikasi hasil akhir & pelaporan`, 'Memenuhi kriteria mutu / KKTP', 'Dokumentasi hasil belum lengkap', 'Penyusunan laporan & refleksi perbaikan'],
          ],
        },
        aktivitas1: [
          {
            no: 1,
            soal: `Jelaskan konsep utama serta tujuan penerapan ${topik} dalam ruang lingkup mata pelajaran ${mapel}!`,
            kunci: `Memahami prinsip kerja, standar kualitas, dan prosedur baku ${topik} secara sistematis.`,
            skor: 4,
          },
          {
            no: 2,
            soal: `Identifikasi 3 komponen atau prasyarat penting (${kompetensiAwal}) yang wajib disiapkan sebelum melaksanakan ${topik}!`,
            kunci: 'Kesiapan perangkat/instrumen kerja, pemahaman instruksi/SOP, dan penerapan prinsip keselamatan kerja.',
            skor: 4,
          },
          {
            no: 3,
            soal: `Berdasarkan tabel studi kasus di ${konteksLokal}, analisislah dampak yang terjadi apabila tahapan pelaksanaan ${topik} dilakukan tidak sesuai urutan prosedur!`,
            kunci: 'Menimbulkan penurunan kualitas hasil kerja, risiko kesalahan teknis, dan ketidakefisienan waktu/sumber daya.',
            skor: 4,
          },
          {
            no: 4,
            soal: `Rancanglah langkah solusi perbaikan yang konkret untuk mengatasi hambatan pada tahap pelaksanaan ${topik}!`,
            kunci: 'Melakukan verifikasi ulang parameter kerja, berkolaborasi dengan tim, dan mendokumentasikan setiap perubahan.',
            skor: 4,
          },
          {
            no: 5,
            soal: `Tuliskan kesimpulan reflektif mengenai keterkaitan penguasaan ${topik} dengan kesiapan menghadapi dunia kerja profesional!`,
            kunci: 'Ketelitian prosedural dan tanggung jawab dalam ${topik} menjadi fondasi kompetensi kerja profesional.',
            skor: 4,
          },
        ],
        aktivitas2PG: [
          {
            no: 1,
            tanya: `Langkah paling krusial yang harus dilakukan pada tahap awal sebelum menerapkan prosedur ${topik} di ${konteksLokal} adalah ....`,
            opsi: [
              'A. Langsung menyusun laporan akhir tanpa pengamatan',
              'B. Melakukan verifikasi kesiapan prasyarat, instrumen, dan standar operasional (SOP)',
              'C. Mengabaikan potensi risiko keselamatan kerja',
              'D. Menunggu evaluasi akhir tanpa pencatatan proses',
              'E. Mengubah seluruh prosedur baku tanpa dasar analisis',
            ],
            kunci: 'B',
            bahas: 'Verifikasi kesiapan awal menjamin ketepatan dan keamanan pelaksanaan prosedur.',
          },
          {
            no: 2,
            tanya: `Dalam pendekatan Pembelajaran Mendalam (Deep Learning), tahapan ketika peserta didik mempraktikkan langsung konsep ${topik} pada studi kasus nyata disebut tahap ....`,
            opsi: [
              'A. Memahami (Understanding)',
              'B. Mengaplikasi (Applying)',
              'C. Mengingat Pasif',
              'D. Menyalin Catatan',
              'E. Evaluasi Administratif',
            ],
            kunci: 'B',
            bahas: 'Tahap Mengaplikasi berfokus pada penerapan kontekstual konsep ke dalam praktik nyata.',
          },
          {
            no: 3,
            tanya: `Apabila dalam pelaksanaan ${topik} ditemukan hasil yang menyimpang dari standar mutu, tindakan penalaran kritis yang paling tepat adalah ....`,
            opsi: [
              'A. Menyembunyikan data penyimpangan agar terlihat sempurna',
              'B. Menelusuri akar penyebab pada setiap tahapan prosedur dan melakukan perbaikan terukur',
              'C. Menghentikan seluruh kegiatan tanpa analisis',
              'D. Menyalahkan anggota kelompok lain',
              'E. Mengulang pekerjaan tanpa mengevaluasi penyebab kesalahan',
            ],
            kunci: 'B',
            bahas: 'Penalaran kritis menuntut penelusuran akar masalah berbasis bukti sebelum tindakan korektif.',
          },
          {
            no: 4,
            tanya: `Tujuan utama dilakukannya kegiatan refleksi dan umpan balik sejawat (peer-review) setelah praktik ${topik} adalah ....`,
            opsi: [
              'A. Membandingkan kelemahan antar kelompok secara negatif',
              'B. Mengevaluasi proses belajar, memperkuat pemahaman bermakna, dan merancang perbaikan berkelanjutan',
              'C. Mengurangi waktu belajar di kelas',
              'D. Menggantikan seluruh penilaian sumatif',
              'E. Menghindari penyusunan laporan tertulis',
            ],
            kunci: 'B',
            bahas: 'Refleksi membangun kesadaran metakognitif peserta didik terhadap proses dan hasil belajarnya.',
          },
          {
            no: 5,
            tanya: `Penerapan ${topik} secara konsisten dan akuntabel mencerminkan perwujudan Dimensi Profil Lulusan terutama pada aspek ....`,
            opsi: [
              'A. Penalaran Kritis, Kemandirian, dan Kolaborasi',
              'B. Ketergantungan penuh pada instruksi guru',
              'C. Hafalan teks tanpa pemahaman konteks',
              'D. Persaingan individual tanpa kerja sama',
              'E. Pengabaian standar keselamatan',
            ],
            kunci: 'A',
            bahas: 'Integrasi analisis masalah, tanggung jawab mandiri, dan kerja tim mencerminkan Profil Lulusan 2026.',
          },
        ],
      };
    }
