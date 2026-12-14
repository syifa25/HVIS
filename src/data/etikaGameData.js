export const GAME_CHAPTERS = [
  {
    id: 1,
    chapterLabel: 'BAB 1',
    title: 'Bertamu ke Rumah Teman',
    hostName: 'Gibran',
    hostRole: 'Teman Kuliah',
    characterType: 'gibran',
    sceneTheme: 'friend',
    location: 'Ruang Tamu Rumah Gibran',
    description:
      'Menjaga batasan etika, barang pribadi, dan waktu istirahat meskipun hubungan pertemanan sudah akrab dan santai.',
    scenarios: [
      {
        id: '1-1',
        stepLabel: 'Tahap 1: Sebelum & Saat Tiba',
        narration:
          'Kamu berencana mampir ke rumah Gibran sore ini untuk membahas tugas. Sesampainya di depan teras, pintu utama rumahnya tampak sedikit terbuka.',
        hostSpeech: '(Terdengar suara langkah kaki Gibran di ruang tengah)',
        choices: [
          {
            text: 'Mengirim pesan singkat 15 menit sebelum berangkat, lalu mengetuk pintu dan mengucap salam di teras.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Gibran tersenyum ramah menyambut di pintu',
            hostReply:
              'Nah, pas banget kamu ngabarin dulu! Ayo masuk, kebetulan ruang tamunya baru aja aku beresin.',
            feedback: 'Memberi kabar dan menunggu izin masuk menjaga kenyamanan dan kesiapan tuan rumah.'
          },
          {
            text: 'Langsung datang tanpa kabar karena sudah akrab, namun tetap mengetuk pintu dengan sopan di teras.',
            points: 5,
            pillars: { adab: 10, kepribadian: 10, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Gibran tampak sedikit kaget namun tetap tersenyum',
            hostReply:
              'Eh, kamu! Kirain siapa sore-sore. Sebentar ya aku rapikan meja dulu, soalnya mendadak banget.',
            feedback: 'Kamu sudah sopan saat mengetuk pintu, tetapi datang tanpa kabar membuat tuan rumah kurang siap.'
          },
          {
            text: 'Berteriak memanggil nama Gibran dengan ceria dari luar pagar agar ia cepat keluar membukakan pintu.',
            points: 2,
            pillars: { adab: 2, kepribadian: 10, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Gibran menggaruk kepala sambil melirik tetangga sebelah',
            hostReply:
              'Iya iya sebentar, jangan teriak-teriak dong, sebelah rumah lagi ada bayi tidur.',
            feedback: 'Niatmu memang ramah, tetapi berteriak di lingkungan permukiman melanggar tata krama.'
          },
          {
            text: 'Langsung membuka pintu depan tanpa mengetuk dan masuk duduk di sofa karena merasa sudah seperti saudara.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Gibran terlihat risih dan terkejut saat keluar dari kamar',
            hostReply:
              'Waduh, kaget aku! Lain kali ketuk pintu atau salam dulu di luar ya sebelum masuk.',
            feedback: 'Keakraban bukan alasan untuk menerobos masuk tanpa izin ke rumah orang lain.'
          }
        ]
      },
      {
        id: '1-2',
        stepLabel: 'Tahap 2: Menunggu & Duduk di Ruang Tamu',
        narration:
          'Gibran mempersilakanmu masuk sebentar sementara ia ke belakang mengambil minum. Di atas meja tamu terdapat buku catatan dan tablet milik Gibran yang layarnya menyala.',
        hostSpeech: 'Duduk dulu ya, aku ambilkan minum sebentar di dapur.',
        choices: [
          {
            text: 'Duduk dengan rapi di kursi tamu yang tersedia dan mengalihkan pandangan dari layar tablet Gibran.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Gibran kembali membawa minuman dengan wajah senang',
            hostReply:
              'Ini minumnya. Makasih ya sudah nunggu dengan nyaman, yuk langsung kita bahas tugasnya.',
            feedback: 'Menjaga pandangan dari barang pribadi tuan rumah menunjukkan rasa hormat terhadap privasi.'
          },
          {
            text: 'Menunggu di kursi tamu sambil merapikan sedikit tumpukan buku Gibran di meja agar terlihat lebih teratur.',
            points: 5,
            pillars: { adab: 10, kepribadian: 10, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Gibran melirik posisi bukunya yang bergeser',
            hostReply:
              'Eh makasih lho dirapiin, cuma tadi halaman referensinya sengaja aku tandai di tumpukan atas.',
            feedback: 'Niatmu membantu sangat baik, tetapi menyentuh barang orang tanpa izin bisa menggeser tatanan pribadinya.'
          },
          {
            text: 'Berdiri berkeliling melihat-lihat pajangan foto keluarga Gibran di sudut ruang tamu sambil menunggu.',
            points: 2,
            pillars: { adab: 5, kepribadian: 5, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Gibran tersenyum kaku melihatmu berkeliling ruangan',
            hostReply:
              'Oh, lagi lihat-lihat foto ya? Sini duduk aja dulu di sofa biar lebih santai.',
            feedback: 'Sebaiknya tetap duduk di area tamu sampai tuan rumah mengajak melihat bagian rumah lainnya.'
          },
          {
            text: 'Menggeser layar tablet Gibran yang menyala di meja untuk melihat aplikasi apa yang sedang ia buka.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Gibran langsung menutup layar tabletnya dengan raut kurang senang',
            hostReply:
              'Eh, jangan dibuka-buka dong, itu ada catatan pribadi sama chat keluargaku di situ.',
            feedback: 'Membuka perangkat pribadi orang lain tanpa izin adalah pelanggaran privasi yang serius.'
          }
        ]
      },
      {
        id: '1-3',
        stepLabel: 'Tahap 3: Saat Mengobrol',
        narration:
          'Gibran mulai menjelaskan bagian materi yang sudah ia kerjakan dengan antusias. Di saat bersamaan, grup chat di ponselmu terus berbunyi.',
        hostSpeech: 'Jadi menurutku bagian alur sistemnya paling pas kalau kita buat seperti ini...',
        choices: [
          {
            text: 'Mengaktifkan mode senyap pada ponsel, menaruhnya di meja, dan menatap Gibran sambil menyimak penjelasannya.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Gibran tampak bersemangat karena merasa didengarkan',
            hostReply:
              'Asyik banget diskusi sama kamu, nyambung terus! Lanjut ke bagian berikutnya ya.',
            feedback: 'Memberikan perhatian penuh saat lawan bicara menjelaskan adalah bentuk penghormatan tertinggi.'
          },
          {
            text: 'Meminta izin sebentar untuk membalas satu pesan penting, lalu kembali fokus menyimak penjelasan Gibran.',
            points: 5,
            pillars: { adab: 10, kepribadian: 8, privasi: 5 },
            expression: 'awkward',
            gestureText: 'Gibran mengangguk singkat sambil menunggu',
            hostReply:
              'Oh oke, balas aja dulu. Nanti kalau sudah selesai kabari biar aku ulang penjelasannya.',
            feedback: 'Meminta izin sudah sopan, meski jeda percakapan sedikit memotong alur diskusi tuan rumah.'
          },
          {
            text: 'Tetap mengangguk-angguk ramah sambil sesekali menggulir linimasa media sosial di layar ponsel.',
            points: 2,
            pillars: { adab: 2, kepribadian: 8, privasi: 5 },
            expression: 'awkward',
            gestureText: 'Gibran berhenti bicara sebentar melihat matamu ke layar HP',
            hostReply:
              'Kamu dengerin bagian yang tadi nggak? Kayaknya kamu lagi asyik baca sesuatu di HP.',
            feedback: 'Sikap ramah saja tidak cukup jika perhatianmu terpecah oleh ponsel saat orang lain berbicara.'
          },
          {
            text: 'Langsung memutar video lucu dengan suara keras dari ponselmu di tengah penjelasan Gibran.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Gibran menutup buku catatannya dengan ekspresi kesal',
            hostReply:
              'Yaelah, aku lagi serius jelasin malah nonton video kencang-kencang. Jadi malas lanjutin.',
            feedback: 'Memotong pembicaraan dengan kebisingan ponsel menunjukkan ketidakpedulian terhadap tuan rumah.'
          }
        ]
      },
      {
        id: '1-4',
        stepLabel: 'Tahap 4: Menggunakan Fasilitas Rumah',
        narration:
          'Setelah satu jam berdiskusi, tenggorokanmu terasa kering sementara gelas minumanmu sudah habis. Kamu juga ingin mencuci tangan di kamar mandi.',
        hostSpeech: 'Gimana, bagian ini sudah cukup jelas atau mau istirahat sebentar?',
        choices: [
          {
            text: 'Meminta izin dengan sopan kepada Gibran untuk menumpang ke kamar mandi dan menanyakan letaknya.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Gibran menunjuk arah lorong dengan ramah',
            hostReply:
              'Boleh banget, lurus aja ke belakang sebelah kanan. Sekalian aku ambilin minum lagi ya.',
            feedback: 'Selalu meminta izin sebelum mengakses bagian dalam rumah menjaga kenyamanan penghuni rumah.'
          },
          {
            text: 'Berjalan menuju dapur sendiri tanpa izin karena sudah tahu letaknya, namun tetap menyapa sopan saat lewat.',
            points: 5,
            pillars: { adab: 5, kepribadian: 10, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Gibran menoleh kaget melihatmu sudah berdiri di pintu dapur',
            hostReply:
              'Eh mau ke belakang? Bilang aja tadi, soalnya di dapur lagi berantakan habis masak.',
            feedback: 'Meskipun sudah hafal denah rumah teman, area dapur tetap termasuk ruang domestik yang perlu izin.'
          },
          {
            text: 'Langsung membuka pintu kulkas di ruang makan untuk mencari air dingin sambil bercanda akrab.',
            points: 2,
            pillars: { adab: 2, kepribadian: 8, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Gibran tersenyum canggung melihat pintu kulkasnya dibuka',
            hostReply:
              'Waduh, isi kulkasnya lagi kosong cuma ada bahan masakan Ibu. Ambil di dispenser aja ya.',
            feedback: 'Membuka lemari penyimpanan atau kulkas tanpa izin melampaui batas privasi tuan rumah.'
          },
          {
            text: 'Masuk ke kamar tidur Gibran untuk memakai cermin dan mengambil tisu di mejanya tanpa bertanya dulu.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Gibran langsung menyusul ke pintu kamar dengan wajah tidak nyaman',
            hostReply:
              'Hei, kamarku belum diberesin, jangan asal masuk ke kamar pribadi dong.',
            feedback: 'Kamar tidur adalah area paling privat di dalam rumah dan tidak boleh dimasuki tanpa izin.'
          }
        ]
      },
      {
        id: '1-5',
        stepLabel: 'Tahap 5: Berpamitan Pulang',
        narration:
          'Jam dinding sudah menunjukkan pukul 21.15 WIB. Tugas sudah selesai dibahas dan Gibran mulai terlihat menguap pelan menahan kantuk.',
        hostSpeech: 'Akhirnya beres juga ya bagian intinya untuk presentasi besok.',
        choices: [
          {
            text: 'Segera merapikan barang bawaan, berterima kasih atas waktunya, dan berpamitan pulang sebelum terlalu malam.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Gibran mengantar sampai teras dengan senyum lega',
            hostReply:
              'Makasih banyak ya sudah mampir dan bantuin! Hati-hati di jalan pulang.',
            feedback: 'Kepekaan membaca waktu istirahat tuan rumah membuat kunjungan ditutup dengan kesan terbaik.'
          },
          {
            text: 'Berpamitan dengan sopan, namun masih berdiri mengobrol ringan di depan pintu selama 20 menit lagi.',
            points: 5,
            pillars: { adab: 10, kepribadian: 8, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Gibran sesekali melirik jam sambil tetap berusaha ramah',
            hostReply:
              'Iya seru sih bahas itu, cuma besok kita masuk pagi nih, lanjut di kampus aja ya.',
            feedback: 'Niat menjaga keakraban sudah baik, tetapi obrolan penutup sebaiknya singkat saat sudah malam.'
          },
          {
            text: 'Mengajak Gibran bermain game online satu ronde lagi karena merasa tanggung sudah berada di rumahnya.',
            points: 2,
            pillars: { adab: 5, kepribadian: 8, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Gibran menguap pelan dengan ekspresi serba salah',
            hostReply:
              'Duh maaf banget, mataku sudah berat nih, kayaknya nggak kuat kalau mabar sekarang.',
            feedback: 'Memaksakan aktivitas tambahan saat tuan rumah terlihat lelah menunjukkan kurangnya kepekaan waktu.'
          },
          {
            text: 'Langsung memakai sepatu dan keluar pagar begitu saja tanpa berpamitan karena menganggap besok akan bertemu lagi.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 5 },
            expression: 'annoyed',
            gestureText: 'Gibran kebingungan di ruang tamu melihatmu sudah menghilang',
            hostReply:
              '(Gibran mengirim chat): Loh, kamu sudah pulang? Kirain masih di teras, nggak pamit dulu.',
            feedback: 'Pulang tanpa berpamitan melanggar etika dasar bertamu dan membuat tuan rumah bingung.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    chapterLabel: 'BAB 2',
    title: 'Bertamu ke Rumah Tetangga',
    hostName: 'Bu Oliv',
    hostRole: 'Tetangga Lingkungan',
    characterType: 'bu_oliv',
    sceneTheme: 'neighbor',
    location: 'Teras & Ruang Tamu Bu Oliv',
    description:
      'Menjaga kesantunan formal, menghargai waktu istirahat warga, dan menjaga kerukunan antar-tetangga.',
    scenarios: [
      {
        id: '2-1',
        stepLabel: 'Tahap 1: Memilih Waktu & Membuka Kunjungan',
        narration:
          'Kamu diminta mengantarkan surat pemberitahuan kegiatan warga ke rumah Bu Oliv. Saat ini pukul 16.30 WIB, suasana teras tampak rapi dan tenang.',
        hostSpeech: '(Pintu teras tertutup namun lampu teras menyala hangat)',
        choices: [
          {
            text: 'Datang pada jam bertamu yang wajar, mengetuk pintu perlahan, dan mengucap salam dengan suara santun.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Bu Oliv membuka pintu dengan senyum ramah menyambut',
            hostReply:
              'Waalaikumsalam, eh Nak! Pas sekali sore ini Ibu sedang santai di ruang depan. Mari silakan.',
            feedback: 'Memilih waktu yang tepat dan membuka salam dengan tenang menghormati kenyamanan warga.'
          },
          {
            text: 'Mengetuk pintu dengan sopan, namun tetap datang berkunjung pada pukul 13.30 WIB di jam istirahat siang.',
            points: 5,
            pillars: { adab: 10, kepribadian: 8, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Bu Oliv keluar dengan wajah masih mengantuk',
            hostReply:
              'Oh iya Nak, sebentar ya Ibu baru saja memejamkan mata sebentar. Ada perlu apa ya?',
            feedback: 'Tutur katamu sudah sopan, tetapi bertamu pada jam istirahat siang mengganggu waktu istirahat tetangga.'
          },
          {
            text: 'Menekan bel rumah berkali-kali secara beruntun agar Bu Oliv segera mendengar dan membukakan pintu.',
            points: 2,
            pillars: { adab: 2, kepribadian: 8, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Bu Oliv bergegas membuka pintu dengan raut terkejut',
            hostReply:
              'Iya sebentar Nak, jangan ditekan terus belnya, Ibu kira ada keadaan darurat di luar.',
            feedback: 'Membunyikan bel berulang kali menimbulkan kebisingan dan membuat tuan rumah panik.'
          },
          {
            text: 'Berteriak memanggil nama Bu Oliv dari pinggir jalan depan rumah tanpa turun dari kendaraan.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Bu Oliv tampak tidak nyaman karena tetangga sekitar ikut menengok',
            hostReply:
              'Kalau ada perlu silakan turun dan ketuk pintu ya Nak, tidak enak didengar tetangga sebelah.',
            feedback: 'Memanggil tetangga dengan berteriak dari jalan sangat tidak sopan dan mengganggu ketenangan lingkungan.'
          }
        ]
      },
      {
        id: '2-2',
        stepLabel: 'Tahap 2: Menyampaikan Maksud Kedatangan',
        narration:
          'Bu Oliv mempersilakanmu duduk di kursi teras dan menanyakan maksud kedatanganmu sore ini.',
        hostSpeech: 'Ada keperluan apa ya Nak sore-sore mampir ke rumah Ibu?',
        choices: [
          {
            text: 'Memperkenalkan diri singkat, menyampaikan tujuan mengantar surat warga secara jelas, dan menyerahkan amplopnya.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Bu Oliv menerima surat sambil mengangguk paham',
            hostReply:
              'Oh, surat undangan kerja bakti hari Minggu ya. Jelas sekali penjelasannya, terima kasih ya Nak.',
            feedback: 'Menyampaikan maksud secara ringkas dan sopan menunjukkan penghargaan terhadap waktu tetangga.'
          },
          {
            text: 'Langsung menyerahkan surat ke tangan Bu Oliv dengan sopan namun terburu-buru tanpa menjelaskan isinya.',
            points: 5,
            pillars: { adab: 8, kepribadian: 5, privasi: 10 },
            expression: 'awkward',
            gestureText: 'Bu Oliv membolak-balik amplop dengan wajah bertanya-tanya',
            hostReply:
              'Ini surat dari pengurus RT ya? Sebentar Ibu baca dulu isinya tentang acara apa.',
            feedback: 'Kamu sudah menghargai waktu tuan rumah, tetapi penjelasan singkat tetap diperlukan agar komunikatif.'
          },
          {
            text: 'Bercerita panjang lebar mengenai kesibukan kuliahmu terlebih dahulu sebelum menyebutkan tujuan utama datang.',
            points: 2,
            pillars: { adab: 5, kepribadian: 8, privasi: 2 },
            expression: 'awkward',
            gestureText: 'Bu Oliv mendengarkan sambil sesekali melirik ke arah dapur',
            hostReply:
              'Wah semangat kuliahnya ya. Jadi maksud kedatangan ke sini tadi mau menyampaikan apa Nak?',
            feedback: 'Bersikap ramah itu baik, namun saat bertamu formal sebaiknya sampaikan maksud utama terlebih dahulu.'
          },
          {
            text: 'Menaruh surat di pagar lalu meminta Bu Oliv menandatangani daftar hadir dengan nada memerintah.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 5 },
            expression: 'annoyed',
            gestureText: 'Bu Oliv mengerutkan dahi mendengar nada bicaramu',
            hostReply:
              'Lain kali sampaikan dengan bahasa yang lebih santun ya Nak kalau bertamu ke rumah warga.',
            feedback: 'Nada bicara yang ketus merusak hubungan baik antarwarga di lingkungan bertetangga.'
          }
        ]
      },
      {
        id: '2-3',
        stepLabel: 'Tahap 3: Menghargai Batas Ruang',
        narration:
          'Bu Oliv masuk sebentar ke ruang dalam untuk mengambil pulpen guna menandatangani tanda terima surat. Pintu penghubung ruang tengah terbuka.',
        hostSpeech: 'Tunggu sebentar di kursi teras ya Nak, Ibu ambilkan pulpen di meja dalam.',
        choices: [
          {
            text: 'Tetap duduk tenang di kursi teras tempat kamu dipersilakan tanpa menengok ke bagian dalam rumah.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Bu Oliv kembali dengan senyum nyaman',
            hostReply:
              'Ini sudah Ibu tanda tangani ya Nak. Terima kasih sudah menunggu dengan sabar di teras.',
            feedback: 'Menjaga posisi tetap di area tamu menghormati batas privasi rumah tangga tetangga.'
          },
          {
            text: 'Berdiri di ambang pintu teras sambil melihat tanaman hias di sudut halaman samping rumah Bu Oliv.',
            points: 5,
            pillars: { adab: 8, kepribadian: 8, privasi: 4 },
            expression: 'awkward',
            gestureText: 'Bu Oliv melirik langkahmu yang bergeser ke samping teras',
            hostReply:
              'Oh suka tanaman hias juga ya? Sini duduk lagi di teras, sudah selesai tanda tangannya.',
            feedback: 'Tidak masuk ke dalam sudah baik, namun berkeliling area samping rumah tanpa izin tetap kurang tepat.'
          },
          {
            text: 'Melongokkan kepala ke ruang tengah untuk melihat dekorasi ruang keluarga Bu Oliv yang baru dicat.',
            points: 2,
            pillars: { adab: 2, kepribadian: 5, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Bu Oliv tampak kaget melihatmu melongok ke ruang tengah',
            hostReply:
              'Eh, mari di teras saja ya Nak, ruang dalamnya masih belum sempat Ibu rapikan.',
            feedback: 'Mengintip atau melongok ke ruang dalam membuat penghuni rumah merasa privasinya terganggu.'
          },
          {
            text: 'Berjalan masuk mengikuti Bu Oliv sampai ke ruang keluarga tanpa dipersilakan masuk olehnya.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Bu Oliv langsung menghentikan langkahnya dengan raut tidak nyaman',
            hostReply:
              'Maaf Nak, silakan tunggu di luar teras saja ya, Ibu tidak mempersilakan masuk ke dalam.',
            feedback: 'Memasuki area dalam rumah tetangga tanpa izin adalah pelanggaran batas ruang pribadi.'
          }
        ]
      },
      {
        id: '2-4',
        stepLabel: 'Tahap 4: Menjaga Etika Obrolan',
        narration:
          'Sambil menyerahkan kembali lembar tanda terima, Bu Oliv berbasa-basi sebentar mengenai situasi lingkungan blok sebelah.',
        hostSpeech: 'Akhir-akhir ini jalan blok depan agak ramai kendaraan lewat malam hari ya Nak.',
        choices: [
          {
            text: 'Menanggapi secara bijak dengan fokus pada pentingnya menjaga ketertiban bersama tanpa menyudutkan warga mana pun.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Bu Oliv mengangguk setuju dengan senyum hangat',
            hostReply:
              'Betul sekali Nak, semoga lewat kerja bakti Minggu nanti warga makin kompak menjaga kenyamanan.',
            feedback: 'Menjaga obrolan tetap positif dan bebas gosip mencegah konflik sosial antar-tetangga.'
          },
          {
            text: 'Menjawab singkat dengan sopan lalu langsung mengalihkan pembicaraan agar tidak membahas tetangga lain.',
            points: 5,
            pillars: { adab: 10, kepribadian: 5, privasi: 10 },
            expression: 'awkward',
            gestureText: 'Bu Oliv tersenyum tipis menerima jawaban singkatmu',
            hostReply:
              'Iya juga ya. Baiklah kalau begitu, ada lagi yang perlu disampaikan Nak?',
            feedback: 'Kamu berhasil menghindari gosip, meski respons yang terlalu kaku terasa sedikit canggung.'
          },
          {
            text: 'Ikut menebak-nebak rumah tetangga mana yang sering menerima tamu malam agar obrolan terasa akrab.',
            points: 2,
            pillars: { adab: 2, kepribadian: 8, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Bu Oliv tampak ragu mendengar spekulasimu',
            hostReply:
              'Wah jangan berprasangka dulu Nak, belum tentu juga itu tamu dari rumah yang kamu sebut.',
            feedback: 'Membicarakan spekulasi tentang tetangga lain berisiko menyebarkan fitnah di lingkungan.'
          },
          {
            text: 'Menanyakan berapa penghasilan suami Bu Oliv atau alasan keluarganya jarang terlihat ikut kumpul warga.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Bu Oliv langsung berubah serius dan menjaga jarak',
            hostReply:
              'Maaf Nak, itu urusan pribadi keluarga kami yang tidak perlu dibahas di luar.',
            feedback: 'Menanyakan urusan finansial atau masalah internal rumah tangga tetangga sangat tidak beretika.'
          }
        ]
      },
      {
        id: '2-5',
        stepLabel: 'Tahap 5: Mengakhiri Kunjungan',
        narration:
          'Lembar tanda terima surat sudah berada di tanganmu dan tugas pengantaran surat ke rumah Bu Oliv telah selesai.',
        hostSpeech: 'Sudah lengkap semua ya Nak tanda tangannya?',
        choices: [
          {
            text: 'Mengucapkan terima kasih dengan santun, menitipkan salam untuk keluarga, dan berpamitan pulang.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Bu Oliv melambaikan tangan ramah dari teras',
            hostReply:
              'Sama-sama Nak, terima kasih juga sudah mengantar. Salam balik buat Bapak dan Ibu di rumah ya.',
            feedback: 'Penutupan kunjungan yang santun memperkuat keharmonisan hidup bertetangga.'
          },
          {
            text: 'Berpamitan dengan sopan namun langsung berbalik cepat tanpa mengucapkan terima kasih atas waktunya.',
            points: 5,
            pillars: { adab: 8, kepribadian: 4, privasi: 10 },
            expression: 'awkward',
            gestureText: 'Bu Oliv hanya sempat mengangguk sebelum kamu berjalan pergi',
            hostReply:
              'Oh iya, hati-hati di jalan ya Nak...',
            feedback: 'Kamu sudah menghargai waktu tuan rumah, tetapi ucapan terima kasih membuat perpisahan lebih hangat.'
          },
          {
            text: 'Tetap berdiri di teras bercerita tentang keluhan pribadi selama 15 menit setelah urusan surat selesai.',
            points: 2,
            pillars: { adab: 5, kepribadian: 8, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Bu Oliv berdiri memegang gagang pintu dengan wajah lelah',
            hostReply:
              'Iya Nak sabar ya, maaf Ibu harus masuk dulu karena masakan di dapur sudah matang.',
            feedback: 'Berlama-lama setelah urusan formal selesai menyita waktu istirahat atau pekerjaan tuan rumah.'
          },
          {
            text: 'Langsung berjalan keluar pagar sambil bermain ponsel tanpa menoleh atau berpamitan kepada Bu Oliv.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 5 },
            expression: 'annoyed',
            gestureText: 'Bu Oliv menggelengkan kepala melihat sikapmu',
            hostReply:
              'Anak muda sekarang datang dan pergi tidak ada pamitnya sama sekali.',
            feedback: 'Meninggalkan tuan rumah tanpa berpamitan merupakan bentuk ketidaksopanan dalam bermasyarakat.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    chapterLabel: 'BAB 3',
    title: 'Bertamu ke Rumah Keluarga',
    hostName: 'Paman Windah',
    hostRole: 'Kerabat Lebih Tua',
    characterType: 'paman_windah',
    sceneTheme: 'family',
    location: 'Ruang Keluarga Paman Windah',
    description:
      'Menghormati anggota keluarga yang lebih tua, menjaga topik obrolan sensitif, dan menghargai ruang pribadi kerabat.',
    scenarios: [
      {
        id: '3-1',
        stepLabel: 'Tahap 1: Penyambutan & Penyesuaian Diri',
        narration:
          'Kamu berkunjung ke rumah Paman Windah pada akhir pekan. Di ruang tamu sudah ada Paman Windah dan beberapa kerabat yang lebih tua.',
        hostSpeech: 'Wah, akhirnya keponakan Paman main ke sini juga! Apa kabar kamu?',
        choices: [
          {
            text: 'Menyapa dengan hangat, bersalaman dengan santun kepada Paman dan kerabat yang lebih tua, lalu menanyakan kabar mereka.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Paman Windah tersenyum lebar menyambut kedatanganmu',
            hostReply:
              'Alhamdulillah Paman sehat! Senang banget lihat kamu makin santun. Ayo duduk sini di tengah.',
            feedback: 'Menghormati yang lebih tua dengan sapaan hangat mempererat silaturahmi keluarga.'
          },
          {
            text: 'Menyapa Paman Windah dengan ramah, namun langsung duduk di sofa tanpa menyapa kerabat lain di ruangan.',
            points: 5,
            pillars: { adab: 5, kepribadian: 10, privasi: 8 },
            expression: 'awkward',
            gestureText: 'Paman Windah memberi isyarat mata ke arah kerabat di samping',
            hostReply:
              'Sini kenalan dan salim dulu sama Tante di sebelah, masa cuma nyapa Paman aja.',
            feedback: 'Menyapa seluruh orang yang hadir di ruangan menunjukkan tata krama pergaulan yang menyeluruh.'
          },
          {
            text: 'Hanya mengangguk kecil dari pintu sambil melempar candaan santai tanpa bersalaman dengan yang lebih tua.',
            points: 2,
            pillars: { adab: 2, kepribadian: 8, privasi: 8 },
            expression: 'awkward',
            gestureText: 'Paman Windah tersenyum tipis sambil menggeleng maklum',
            hostReply:
              'Santai banget kayak ketemu teman nongkrong ya, sini masuk dulu.',
            feedback: 'Sikap ramah kepada kerabat yang lebih tua tetap perlu dibingkai dengan tata krama yang hormat.'
          },
          {
            text: 'Masuk sambil tetap memakai earphone dan sibuk mengetik pesan di ponsel tanpa menjawab sapaan Paman.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 5 },
            expression: 'annoyed',
            gestureText: 'Paman Windah tampak kecewa dan terdiam sejenak',
            hostReply:
              'Lepas dulu earphone-nya kalau lagi diajak bicara orang tua, Nak.',
            feedback: 'Mengabaikan sapaan tuan rumah demi gawai adalah sikap yang tidak menghargai kehadiran keluarga.'
          }
        ]
      },
      {
        id: '3-2',
        stepLabel: 'Tahap 2: Menanggapi Jamuan Tuan Rumah',
        narration:
          'Paman Windah membawakan nampan berisi minuman manis dan kue tradisional buatan rumah. Kebetulan kamu sedang mengurangi konsumsi gula.',
        hostSpeech: 'Ayo dicicipi kue sama teh manisnya, tadi pagi dibuat khusus buat kamu.',
        choices: [
          {
            text: 'Mengucapkan terima kasih dengan tulus, mencicipi kuenya sedikit sebagai bentuk penghargaan, dan meminta air putih jika ada.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Paman Windah senang melihat jamuannya dihargai',
            hostReply:
              'Oh lagi kurangi manis ya? Bagus itu jaga kesehatan, sebentar Paman ambilkan air mineral dingin.',
            feedback: 'Menghargai jerih payah tuan rumah sambil menyampaikan kebutuhan secara halus menjaga perasaan kedua pihak.'
          },
          {
            text: 'Meminum teh manis tersebut sampai habis demi menghormati Paman meskipun sebenarnya kamu sedang pantang gula.',
            points: 5,
            pillars: { adab: 10, kepribadian: 8, privasi: 4 },
            expression: 'happy',
            gestureText: 'Paman Windah tersenyum puas melihat gelasmu kosong',
            hostReply:
              'Mantap, habis juga tehnya! Tambah lagi kuenya jangan malu-malu.',
            feedback: 'Kamu sangat menghormati tuan rumah, namun kejujuran yang santun juga penting agar tidak merepotkan diri sendiri.'
          },
          {
            text: 'Menolak suguhan dengan tersenyum santai sambil berkata bahwa kamu sudah kenyang makan di luar tadi.',
            points: 2,
            pillars: { adab: 2, kepribadian: 8, privasi: 8 },
            expression: 'awkward',
            gestureText: 'Paman Windah tampak sedikit kecewa meletakkan kembali piring kue',
            hostReply:
              'Yah sayang sekali, padahal sudah disiapkan dari pagi. Ya sudah diminum aja airnya.',
            feedback: 'Menolak mentah-mentah hidangan yang sudah disiapkan membuat tuan rumah merasa kurang dihargai.'
          },
          {
            text: 'Mengomentari bahwa tehnya terlalu manis dan meminta Paman menggantinya dengan minuman kemasan lain.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 5 },
            expression: 'annoyed',
            gestureText: 'Raut wajah Paman Windah berubah tidak enak hati',
            hostReply:
              'Maaf ya kalau rasanya kurang cocok di lidah kamu, adanya cuma itu di rumah.',
            feedback: 'Mengkritik jamuan tuan rumah secara langsung sangat menyinggung perasaan orang yang menjamu.'
          }
        ]
      },
      {
        id: '3-3',
        stepLabel: 'Tahap 3: Menjaga Topik Pembicaraan',
        narration:
          'Obrolan keluarga berlangsung hangat. Sepupumu yang baru lulus kuliah ikut duduk bergabung di ruang keluarga.',
        hostSpeech: 'Sekarang kita kumpul lengkap nih, gimana kabar kegiatan kalian masing-masing?',
        choices: [
          {
            text: 'Membahas topik yang menyenangkan seperti hobi, rencana liburan keluarga, dan pengalaman positif sehari-hari.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Suasana ruang keluarga menjadi hangat dan penuh tawa',
            hostReply:
              'Nah obrolan begini yang bikin kangen kumpul keluarga, semua ikut cerita dengan nyaman!',
            feedback: 'Memilih topik netral dan positif menjaga kenyamanan seluruh anggota keluarga dari berbagai usia.'
          },
          {
            text: 'Lebih banyak diam mendengarkan sambil sesekali tersenyum agar tidak salah melontarkan pertanyaan.',
            points: 5,
            pillars: { adab: 8, kepribadian: 4, privasi: 10 },
            expression: 'awkward',
            gestureText: 'Paman Windah mengajakmu ikut berbicara agar tidak canggung',
            hostReply:
              'Kok diam aja dari tadi? Ikut cerita dong biar nggak kaku kayak tamu jauh.',
            feedback: 'Menjaga privasi sudah baik, namun partisipasi aktif dalam obrolan membuat suasana lebih akrab.'
          },
          {
            text: 'Bercanda menanyakan kapan sepupumu segera menikah di depan semua anggota keluarga besar.',
            points: 2,
            pillars: { adab: 2, kepribadian: 6, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Sepupumu tersenyum terpaksa sementara Paman mengalihkan topik',
            hostReply:
              'Sudah-sudah, jangan bahas itu dulu, biar dia fokus menata karier pelan-pelan.',
            feedback: 'Pertanyaan personal di depan umum membuat anggota keluarga merasa terpojok.'
          },
          {
            text: 'Menanyakan secara langsung berapa nominal gaji sepupumu dan kenapa Paman belum mengganti mobil lamanya.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Suasana ruangan mendadak hening dan Paman tampak tidak nyaman',
            hostReply:
              'Soal penghasilan dan urusan rumah tangga tidak elok ditanyakan terang-terangan begitu.',
            feedback: 'Pertanyaan seputar gaji, utang, atau harta pribadi adalah batas privasi yang wajib dihormati.'
          }
        ]
      },
      {
        id: '3-4',
        stepLabel: 'Tahap 4: Menghormati Privasi Anggota Keluarga',
        narration:
          'Kamu permisi ke kamar kecil yang berada di lorong bagian dalam. Saat berjalan melewatinya, pintu kamar sepupumu tampak setengah terbuka.',
        hostSpeech: 'Kamar mandinya di ujung lorong sebelah kiri ya.',
        choices: [
          {
            text: 'Berjalan lurus menuju kamar mandi dengan pandangan terjaga, lalu kembali lagi ke ruang keluarga setelah selesai.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Paman Windah melanjutkan obrolan dengan penuh kepercayaan',
            hostReply:
              'Sudah ketemu kan kamar mandinya? Yuk lanjut ngobrol lagi.',
            feedback: 'Menjaga pandangan dan langkah di area lorong rumah menunjukkan integritas dan rasa hormat.'
          },
          {
            text: 'Menutupkan pintu kamar sepupumu yang terbuka sedikit dari luar agar tidak terlihat dari lorong tanpa masuk ke dalam.',
            points: 5,
            pillars: { adab: 8, kepribadian: 8, privasi: 5 },
            expression: 'awkward',
            gestureText: 'Sepupumu heran melihat pintu kamarnya tiba-tiba tertutup',
            hostReply:
              'Eh, pintunya memang sengaja dibuka biar sirkulasi udaranya masuk ke kamar.',
            feedback: 'Niatmu menjaga privasi sudah baik, namun mengubah kondisi pintu ruangan orang lain sebaiknya dihindari.'
          },
          {
            text: 'Masuk sebentar ke kamar sepupumu untuk meminjam sisir di meja riasnya karena merasa sudah dekat seperti saudara.',
            points: 2,
            pillars: { adab: 2, kepribadian: 6, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Sepupumu tampak terkejut melihatmu keluar dari kamarnya',
            hostReply:
              'Loh, kamu habis masuk kamarku? Lain kali bilang dulu ya kalau mau pinjam barang.',
            feedback: 'Hubungan keluarga tetap memerlukan izin sebelum memasuki kamar atau memakai barang pribadi.'
          },
          {
            text: 'Memotret isi kamar sepupumu yang belum sempat dirapikan untuk dijadikan bahan lelucon di grup chat keluarga.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 0 },
            expression: 'annoyed',
            gestureText: 'Paman Windah menegurmu dengan nada tegas saat mengetahuinya',
            hostReply:
              'Hapus fotonya sekarang! Tidak pantas menyebarkan kondisi ruang pribadi keluarga seperti itu.',
            feedback: 'Mendokumentasikan ruang pribadi orang lain tanpa izin adalah pelanggaran privasi berat.'
          }
        ]
      },
      {
        id: '3-5',
        stepLabel: 'Tahap 5: Peka Membaca Situasi untuk Pulang',
        narration:
          'Waktu sudah menunjukkan pukul 17.45 WIB menjelang petang. Paman Windah mulai membereskan gelas kosong di meja dan melihat jam dinding.',
        hostSpeech: 'Wah tidak terasa sudah hampir petang ya obrolan kita hari ini.',
        choices: [
          {
            text: 'Menangkap isyarat waktu tersebut, segera berterima kasih atas jamuan, dan berpamitan sopan kepada seluruh keluarga.',
            points: 10,
            pillars: { adab: 10, kepribadian: 10, privasi: 10 },
            expression: 'happy',
            gestureText: 'Paman Windah mengantar ke depan dengan senyum bangga',
            hostReply:
              'Paman senang sekali kamu mampir hari ini. Hati-hati di jalan, sering-sering main lagi ya!',
            feedback: 'Kepekaan membaca tanda dari tuan rumah menutup silaturahmi dengan sangat berkesan.'
          },
          {
            text: 'Berpamitan dengan sopan namun hanya kepada Paman Windah di teras tanpa berpamitan ke kerabat lain di ruang tengah.',
            points: 5,
            pillars: { adab: 5, kepribadian: 8, privasi: 10 },
            expression: 'awkward',
            gestureText: 'Paman Windah mengingatkanmu untuk menyapa kerabat di dalam dulu',
            hostReply:
              'Pamit juga sama Tante dan sepupumu di dalam dulu sebelum pulang ya.',
            feedback: 'Kamu sudah peka waktu pulang, namun pamit harus ditujukan kepada semua anggota keluarga yang hadir.'
          },
          {
            text: 'Mengajak Paman melanjutkan obrolan satu topik panjang lagi karena kamu masih belum ingin pulang.',
            points: 2,
            pillars: { adab: 5, kepribadian: 8, privasi: 0 },
            expression: 'awkward',
            gestureText: 'Paman Windah mengangguk pelan sambil melirik persiapan petang',
            hostReply:
              'Iya boleh sedikit lagi ya, soalnya sebentar lagi Paman mau bersiap ibadah petang.',
            feedback: 'Kurang peka terhadap tanda waktu tuan rumah membuat tuan rumah sungkan mengakhiri pertemuan.'
          },
          {
            text: 'Meminta Paman membungkuskan sisa kue di meja secara langsung sebelum ditawarkan sebagai bekal pulang.',
            points: -5,
            pillars: { adab: 0, kepribadian: 0, privasi: 5 },
            expression: 'annoyed',
            gestureText: 'Paman Windah terdiam sejenak dengan ekspresi serba salah',
            hostReply:
              'Oh... iya sebentar Paman carikan plastik dulu kalau kamu mau bawa.',
            feedback: 'Meminta makanan tuan rumah dibawa pulang tanpa ditawarkan sangat tidak sopan.'
          }
        ]
      }
    ]
  }
];