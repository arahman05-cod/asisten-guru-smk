// =========================================================================
    // 2. ENGINE GENERATOR RPPM & MODUL AJAR STANDAR REGULASI NASIONAL 2026
    // =========================================================================
    function buildStandardRPPM(params) {
      const {
        namaGuru = 'Guru Mata Pelajaran',
        nipGuru = '-',
        sekolah = DEFAULT_MASTER.sekolah,
        kepalaSekolah = DEFAULT_MASTER.kepalaSekolah,
        tahunAjaran = DEFAULT_MASTER.tahunAjaran,
        konsentrasiKeahlian = 'Layanan Kesehatan / Teknologi Laboratorium Medik',
        fase = 'E',
        kelasSemester = 'X / Ganjil',
        mapel = 'Dasar-Dasar Program Keahlian',
        elemenCP = 'Pemahaman Konsep, Prosedur Kerja Standar & Pengelolaan Data',
        topik = 'Prosedur Keselamatan dan Kesehatan Kerja (K3) serta Pelayanan Prima',
        cp = 'Pada akhir fase ini, peserta didik mampu menerapkan prosedur kerja standar, komunikasi terapeutik, dan keselamatan kerja sesuai regulasi bidang keahlian.',
        kompetensiAwal = 'Peserta didik telah memahami konsep dasar etika profesi dan pengenalan lingkungan kerja di bidang keahlian terkait.',
        saranaPrasarana = 'LCD Proyektor, Laptop/Gawai, LKPD Terstruktur, Peralatan Praktik/Simulasi Laboratorium, Modul Ajar Digital, dan Standar Operasional Prosedur (SOP) Industri/Fasilitas Kesehatan.',
        jumlahPertemuan = 2,
        alokasiWaktu = '4 x 45 Menit (2 Pertemuan)',
        modelPedagogis = 'Problem-Based Learning (PBL)',
        dimensiDipilih = ['penalaran_kritis', 'kreativitas', 'kolaborasi', 'kemandirian', 'komunikasi'],
        prinsipDipilih = ['berkesadaran', 'bermakna', 'menggembirakan'],
        konteksLokal = 'Lingkungan praktik kerja dan fasilitas pelayanan kesehatan/industri di Kota Jambi',
        customGlosarium = [],
        customDaftarPustaka = [],
      } = params;

      const totalPertemuan = Math.max(1, Math.min(12, Number(jumlahPertemuan) || 2));
      const waktu = computeTimeBreakdown(alokasiWaktu, totalPertemuan);
      const dimensiObj = GRADUATE_DIMENSIONS.filter((d) => dimensiDipilih.includes(d.id));
      const prinsipObj = DEEP_PRINCIPLES.filter((p) => prinsipDipilih.includes(p.id));
      const dynamicLKPD = buildDynamicLKPDAndBankSoal(mapel, topik, konteksLokal, kompetensiAwal);

      // Pemetaan Tujuan Pembelajaran (TP) & Kriteria Ketercapaian (KKTP)
      const daftarTP = Array.from({ length: totalPertemuan }, (_, idx) => {
        const ke = idx + 1;
        if (ke === 1) {
          return {
            kode: `TP.${ke}`,
            rumusan: `Melalui kajian kasus dan literasi terstruktur (${prinsipObj.map((p) => p.label).join(', ')}), peserta didik mampu menganalisis konsep inti, regulasi, dan prosedur standar pada materi ${topik} dengan tepat.`,
            kktp: `Peserta didik mencapai ketuntasan apabila mampu mengidentifikasi minimal 80% prinsip utama dan langkah prosedural ${topik} pada instrumen asesmen formatif (predikat Baik).`,
          };
        }
        if (ke === totalPertemuan && totalPertemuan > 1) {
          return {
            kode: `TP.${ke}`,
            rumusan: `Melalui praktik simulasi berbasis ${modelPedagogis} yang dikontekstualisasikan dengan ${konteksLokal}, peserta didik mampu mendemonstrasikan penerapan ${topik}, mengevaluasi kendala lapangan, serta menyusun laporan solusi secara kolaboratif.`,
            kktp: `Peserta didik mencapai ketuntasan apabila mampu mendemonstrasikan praktik kerja sesuai SOP tanpa kesalahan kritis dan mempresentasikan refleksi hasil dengan skor rubrik minimal 75 (kategori Baik/Tuntas).`,
          };
        }
        return {
          kode: `TP.${ke}`,
          rumusan: `Melalui eksplorasi terstruktur dan diskusi kelompok, peserta didik mampu merancang alur penerapan serta memecahkan studi kasus operasional terkait ${topik} sesuai standar dunia kerja.`,
          kktp: `Peserta didik mencapai ketuntasan apabila mampu menyusun rancangan penyelesaian studi kasus secara sistematis dan argumentatif (minimal kriteria Baik pada rubrik).`,
        };
      });

      // Rincian Pengalaman Belajar Mendalam per Pertemuan (Proporsi Waktu Otomatis)
      const rincianPertemuan = daftarTP.map((tp, idx) => {
        const ke = idx + 1;
        return {
          pertemuanKe: ke,
          durasiTotal: `${waktu.perPertemuan} Menit`,
          tpKode: tp.kode,
          tpRumusan: tp.rumusan,
          pendahuluanDurasi: `${waktu.awal} Menit`,
          pendahuluan: [
            `Orientasi & Kesiapan Diri [Berkesadaran]: Guru membuka pembelajaran dengan salam, doa, pengecekan kehadiran, dan latihan fokus singkat (mindful check-in) untuk memastikan kesiapan mental peserta didik.`,
            `Apersepsi Kontekstual [Bermakna]: Guru menampilkan studi kasus nyata di ${konteksLokal} terkait ${topik} dan mengajukan pertanyaan pemantik untuk menggali pengetahuan awal (${kompetensiAwal}).`,
            `Penyampaian Tujuan & Asesmen Awal [Menggembirakan]: Guru menyampaikan tujuan pembelajaran (${tp.kode}), alur aktivitas LKPD, serta memetakan kesiapan kelompok diferensiasi.`,
          ],
          intiDurasi: `${waktu.inti} Menit`,
          inti: {
            tahap1_memahami: `Tahap 1 — Memahami / Understanding (${waktu.memahami} Menit) [Berkesadaran & Bermakna]: Peserta didik mengamati demonstrasi/studi kasus inti ${topik}. Menggunakan sintaks awal ${modelPedagogis}, peserta didik mengidentifikasi elemen kunci, membaca bahan ajar, dan mendiskusikan struktur prosedural dalam kelompok heterogen.`,
            tahap2_mengaplikasi: `Tahap 2 — Mengaplikasi / Applying (${waktu.mengaplikasi} Menit) [Bermakna & Menggembirakan]: Peserta didik mengerjakan LKPD berbasis kasus riil (${konteksLokal}), mempraktikkan alur kerja ${topik}, menguji ketepatan hasil, serta melakukan pelacakan kesalahan (debugging/evaluasi mutu) bersama fasilitator.`,
            tahap3_merefleksi: `Tahap 3 — Merefleksi / Reflecting (${waktu.merefleksi} Menit) [Berkesadaran & Menggembirakan]: Perwakilan kelompok mempresentasikan hasil kerja, menerima umpan balik konstruktif dari teman sejawat (peer-review), dan merumuskan generalisasi pola penyelesaian masalah.`,
            diferensiasi: `Diferensiasi Pembelajaran (Standar Proses): (1) Konten: Panduan visual bertahap bagi kelompok awal, studi kasus standar bagi kelompok reguler, serta tantangan eksplorasi lanjutan bagi kelompok mahir; (2) Proses: Pendampingan terfokus (scaffolding) saat praktik; (3) Produk: Kebebasan menyajikan laporan tertulis, infografis alur kerja, atau simulasi digital.`,
          },
          penutupDurasi: `${waktu.penutup} Menit`,
          penutup: [
            `Penguatan Konsep: Guru bersama peserta didik menyimpulkan poin-poin esensial pembelajaran pertemuan ke-${ke} mengenai ${topik}.`,
            `Refleksi Diri Peserta Didik [Berkesadaran]: Peserta didik menuliskan jurnal singkat mengenai hal baru yang dipahami dan kendala yang berhasil diatasi.`,
            `Tindak Lanjut [Menggembirakan]: Guru memberikan apresiasi capaian kelompok dan menyampaikan agenda pembelajaran berikutnya.`,
          ],
        };
      });

      const defaultGlosarium = [
        { istilah: 'Pembelajaran Mendalam (Deep Learning)', arti: 'Pendekatan pembelajaran berkesadaran (mindful), bermakna (meaningful), dan menggembirakan (joyful) melalui siklus pengalaman memahami, mengaplikasi, dan merefleksi.' },
        { istilah: 'KKTP (Kriteria Ketercapaian Tujuan Pembelajaran)', arti: 'Serangkaian kriteria atau indikator deskriptif/interval yang menunjukkan sejauh mana peserta didik telah mencapai kompetensi pada tujuan pembelajaran.' },
        { istilah: 'Diferensiasi Pembelajaran', arti: 'Penyesuaian strategi konten, proses, produk, dan lingkungan belajar untuk memenuhi keragaman kesiapan, minat, dan profil belajar peserta didik.' },
        { istilah: 'Asesmen Formatif & Sumatif', arti: 'Penilaian selama proses belajar untuk perbaikan (assessment for/as learning) dan penilaian akhir lingkup materi untuk mengukur ketercapaian tujuan (assessment of learning).' },
      ];

      const defaultPustaka = [
        'Undang-Undang Republik Indonesia Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional.',
        'Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP No. 57 Tahun 2021 tentang Standar Nasional Pendidikan.',
        'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2022). Permendikbudristek Nomor 16 Tahun 2022 tentang Standar Proses & Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan.',
        'Kementerian Pendidikan Dasar dan Menengah RI. (2024–2026). Permendikbudristek Nomor 12 Tahun 2024 jo. KepKa BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran & Kebijakan Pembelajaran Mendalam.',
        `Tim MGMP ${mapel}. (2026). Modul Ajar, LKPD, dan Panduan Praktik ${topik}. ${sekolah}.`,
      ];

      return {
        identitas: {
          satuanPendidikan: sekolah,
          tahunAjaran,
          mataPelajaran: mapel,
          konsentrasiKeahlian,
          elemenCP,
          faseKelasSemester: `Fase ${fase} / Kelas ${kelasSemester}`,
          materiPokok: topik,
          alokasiWaktu,
          jumlahPertemuan: `${totalPertemuan} Pertemuan (${waktu.perPertemuan} Menit/Pertemuan)`,
          namaPenyusun: namaGuru,
          nipPenyusun: nipGuru,
          kepalaSekolah,
        },
        landasanRegulasi: [
          'Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional (Pasal 35 & Pasal 36 tentang Standar Nasional dan Pengembangan Kurikulum).',
          'Peraturan Pemerintah Nomor 4 Tahun 2022 tentang Perubahan atas PP No. 57 Tahun 2021 tentang Standar Nasional Pendidikan (Standar Proses & Standar Penilaian).',
          'Permendikbudristek Nomor 16 Tahun 2022 tentang Standar Proses pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah.',
          'Permendikbudristek Nomor 21 Tahun 2022 tentang Standar Penilaian Pendidikan (Asesmen Formatif dan Asesmen Sumatif).',
          'Permendikbudristek Nomor 12 Tahun 2024 jo. KepKa BSKAP No. 046/H/KR/2025 serta Kebijakan Penguatan Pembelajaran Mendalam (Deep Learning) Kemendikdasmen Tahun 2026.',
        ],
        kesiapanBelajar: {
          pengetahuanAwal: kompetensiAwal,
          minatGayaBelajar: `Peserta didik ${fase === 'E' ? 'kelas X (Fase E)' : 'kelas XI–XII (Fase F)'} memiliki ketertarikan tinggi pada simulasi studi kasus nyata di ${konteksLokal} dengan pendekatan praktik langsung (kinestetik-visual) dan kolaborasi digital.`,
          kebutuhanDiferensiasi: `Kelompok awal (perlu bimbingan) didampingi panduan visual langkah demi langkah; kelompok reguler mengerjakan studi kasus operasional standar; kelompok mahir diberikan tantangan analisis pemecahan masalah kompleks dan tutor sebaya.`,
          karakteristikMateri: `Mencakup pengetahuan konseptual, prosedural, dan metakognitif pada topik ${topik} yang terintegrasi dengan ketelitian kerja, tanggung jawab etis, serta kesiapan menghadapi tantangan dunia kerja di ${konteksLokal}.`,
        },
        desainPembelajaran: {
          capaianPembelajaran: cp,
          dimensiProfilLulusan: dimensiObj,
          prinsipPembelajaran: prinsipObj,
          modelPedagogis,
          saranaPrasarana,
          lintasDisiplin: `• Literasi & Numerasi: Analisis data, ketepatan urutan logika, dan interpretasi informasi prosedural.\n• Kewirausahaan / Dunia Kerja: Efisiensi operasional, pengendalian mutu layanan/produk, dan keselamatan kerja.\n• Teknologi Digital: Pemanfaatan perangkat lunak produktivitas dan simulasi digital dalam ${mapel}.`,
          kemitraanPembelajaran: `Kolaborasi teman sebaya (peer-tutoring & peer-review) dalam kelompok kecil beranggotakan 3–4 siswa serta sinkronisasi konteks praktik bersama dunia usaha/industri (DUDI) di ${konteksLokal}.`,
          lingkunganPembelajaran: `Ruang fisik (Laboratorium / Bengkel Praktik / Kelas kolaboratif) dan ruang virtual (Perangkat lunak simulasi, bahan ajar digital, dan instrumen evaluasi berbasis literasi-numerasi).`,
          pemahamanBermakna: `Penguasaan ${topik} secara mendalam membekali peserta didik dengan ketelitian prosedural, daya nalar kritis, dan akuntabilitas kerja profesional di ${konteksLokal}.`,
          pertanyaanPemantik: [
            `Mengapa ketepatan prosedur dalam ${topik} sangat menentukan kualitas hasil dan keselamatan kerja di ${konteksLokal}?`,
            `Apa dampak nyata yang muncul apabila standar operasional pada ${topik} diabaikan?`,
            `Bagaimana strategi kolaboratif yang paling efektif untuk memastikan pelaksanaan ${topik} berjalan akurat?`,
          ],
          daftarTP,
        },
        rincianPertemuan,
        refleksiGuru: [
          {
            pertanyaan: '1. Apakah seluruh sintaks Pembelajaran Mendalam (Memahami, Mengaplikasi, Merefleksi) terlaksana sesuai alokasi waktu?',
            catatan: 'Terlaksana / Perlu penyesuaian alokasi pada tahap praktik lapangan (diisi pasca-pembelajaran).',
          },
          {
            pertanyaan: '2. Berapa persentase peserta didik yang mencapai kategori Baik/Sangat Baik pada KKTP, dan kendala apa yang paling dominan?',
            catatan: 'Target minimal ≥ 80% peserta didik tuntas KKTP; peserta didik yang belum tuntas segera mengikuti klinik remedial.',
          },
          {
            pertanyaan: '3. Perbaikan strategi apa yang akan diterapkan pada pertemuan berikutnya?',
            catatan: 'Penguatan media simulasi visual dan optimalisasi peran tutor sebaya pada kelompok praktik.',
          },
        ],
        asesmen: {
          jenisAsesmen: [
            {
              jenis: '1. Asesmen Awal (Assessment for Learning)',
              teknik: `Pertanyaan pemantik lisan & kuis diagnostik singkat mengenai prasyarat (${kompetensiAwal}).`,
              tujuan: 'Memetakan kesiapan awal peserta didik untuk pembagian kelompok diferensiasi.',
              perangkat: 'Daftar cek kesiapan belajar & catatan observasi guru.',
            },
            {
              jenis: '2. Asesmen Proses (Assessment as Learning)',
              teknik: `Praktik LKPD (${dynamicLKPD.judulLKPD}) serta observasi diskusi dan peer-review.`,
              tujuan: 'Mengukur ketelitian prosedural, penalaran kritis, dan kolaborasi tim selama pembelajaran.',
              perangkat: 'Rubrik penilaian LKPD (Skor Maks. 100) & lembar observasi sikap.',
            },
            {
              jenis: '3. Asesmen Akhir (Assessment of Learning)',
              teknik: `Tes evaluasi berbasis stimulus kontekstual (PG & Uraian Kasus) serta uji unjuk kerja pada pertemuan ke-${totalPertemuan}.`,
              tujuan: `Mengukur ketercapaian penuh TP.1 s.d. TP.${totalPertemuan} sesuai KKTP.`,
              perangkat: 'Kisi-kisi instrumen, kunci jawaban tervalidasi, dan pedoman penskoran.',
            },
          ],
          kktpInterval: [
            {
              interval: '0 – 64',
              predikat: 'Perlu Bimbingan',
              deskripsi: `Belum konsisten memahami konsep dasar serta masih keliru menjalankan urutan prosedur ${topik}.`,
              tindakLanjut: 'Pendampingan khusus (klinik belajar) dengan panduan visual langkah demi langkah dan latihan terbimbing.',
            },
            {
              interval: '65 – 74',
              predikat: 'Cukup',
              deskripsi: `Mampu mengidentifikasi prinsip dasar ${topik}, namun masih memerlukan arahan dalam menganalisis studi kasus.`,
              tindakLanjut: 'Latihan terstruktur pemecahan masalah bertahap dan pendampingan tutor sebaya.',
            },
            {
              interval: '75 – 89',
              predikat: 'Baik (Tuntas)',
              deskripsi: `Mampu menganalisis konsep dan mendemonstrasikan prosedur ${topik} secara tepat sesuai standar operasional.`,
              tindakLanjut: 'Melanjutkan ke capaian pembelajaran berikutnya dengan penguatan refleksi mandiri.',
            },
            {
              interval: '90 – 100',
              predikat: 'Sangat Baik (Tuntas)',
              deskripsi: `Menguasai seluruh konsep, prosedur kompleks, deteksi kesalahan, serta mampu mengevaluasi solusi secara kritis.`,
              tindakLanjut: 'Pengayaan eksplorasi studi kasus lanjutan di dunia kerja dan berperan sebagai mentor sebaya.',
            },
          ],
        },
        lampiran1LKPD: dynamicLKPD,
        lampiran2KisiKunci: {
          kisiKisi: daftarTP.map((tp, i) => ({
            no: i + 1,
            tp: tp.rumusan,
            materi: topik,
            indikator: `Peserta didik dapat menganalisis dan menerapkan ${topik} pada studi kasus (${tp.kode}).`,
            level: i === 0 ? 'C2–C3' : 'C3–C4',
            sebaran: i === 0 ? 'Isian 1–3, PG No. 1–2' : 'Isian 4–5, PG No. 3–5',
          })),
          kunciIsian: dynamicLKPD.aktivitas1,
          kunciPG: dynamicLKPD.aktivitas2PG,
        },
        lampiran3GlosariumPustaka: {
          glosarium: [...defaultGlosarium, ...customGlosarium],
          daftarPustaka: [...defaultPustaka, ...customDaftarPustaka],
        },
      };
    }
