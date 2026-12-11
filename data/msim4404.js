window.COURSE_MSIM4404 = {
  "id": "msim4404",
  "code": "MSIM4404",
  "name": "Keamanan Jaringan",
  "type": "pg",
  "typeLabel": "Pilihan Ganda",
  "durationMinutes": 60,
  "description": "Membahas konsep keamanan siber (CIA Triad), serangan jaringan & aplikasi, firewall, DMZ, VPN, IDS/IPS, kriptografi, keamanan nirkabel, otentikasi, dan manajemen risiko keamanan.",
  "questions": [
    {
      "id": "kj-1",
      "question": "Tiga pilar utama keamanan informasi yang dikenal sebagai CIA Triad adalah...",
      "options": [
        "Control, Inspection, Authorization",
        "Confidentiality, Integrity, Availability",
        "Cryptography, Intrusion, Authentication",
        "Compliance, Investigation, Auditing"
      ],
      "correctIndex": 1,
      "explanation": "CIA Triad terdiri dari Confidentiality (kerahasiaan), Integrity (keutuhan), dan Availability (ketersediaan)."
    },
    {
      "id": "kj-2",
      "question": "Serangan yang membanjiri server atau jaringan dengan lalu lintas palsu dari banyak sumber sehingga pengguna sah tidak dapat mengakses layanan disebut...",
      "options": [
        "SQL Injection",
        "Phishing",
        "DDoS (Distributed Denial of Service)",
        "Privilege Escalation"
      ],
      "correctIndex": 2,
      "explanation": "DDoS menyerang pilar Availability dengan menghabiskan sumber daya bandwidth, CPU, atau koneksi server target."
    },
    {
      "id": "kj-3",
      "question": "Perbedaan utama antara IDS (Intrusion Detection System) dan IPS (Intrusion Prevention System) adalah...",
      "options": [
        "IDS bekerja pada layer fisik, IPS hanya untuk web",
        "IDS bersifat pasif (mendeteksi dan mengirim peringatan), sedangkan IPS aktif memblokir lalu lintas berbahaya secara real-time",
        "IDS memakai enkripsi asimetris, IPS tidak",
        "IDS hanya berjalan di Linux"
      ],
      "correctIndex": 1,
      "explanation": "IDS memantau salinan trafik dan memberi alert, sementara IPS berada inline sehingga dapat langsung menjatuhkan paket berbahaya."
    },
    {
      "id": "kj-4",
      "question": "Dalam kriptografi, algoritma yang menggunakan kunci berbeda untuk enkripsi (public key) dan dekripsi (private key) disebut...",
      "options": [
        "Kriptografi Simetris",
        "Kriptografi Asimetris",
        "Fungsi Hash Satu Arah",
        "Steganografi"
      ],
      "correctIndex": 1,
      "explanation": "Kriptografi asimetris (seperti RSA, ECC) memakai pasangan kunci publik dan kunci privat."
    },
    {
      "id": "kj-5",
      "question": "Fungsi utama Virtual Private Network (VPN) saat mengakses jaringan perusahaan lewat internet publik adalah...",
      "options": [
        "Mempercepat bandwidth fisik ISP 10 kali lipat",
        "Membangun terowongan terenkripsi (encrypted tunnel) untuk menjaga kerahasiaan dan integritas data",
        "Menghapus kebutuhan firewall kantor",
        "Mengubah alamat MAC secara permanen"
      ],
      "correctIndex": 1,
      "explanation": "VPN mengenkapsulasi dan mengenkripsi lalu lintas jaringan agar aman melewati jaringan publik yang tidak tepercaya."
    },
    {
      "id": "kj-6",
      "question": "Segmen jaringan yang ditempatkan di antara jaringan internal (LAN) dan internet untuk menampung server publik (Web/Mail Server) disebut...",
      "options": [
        "DMZ (Demilitarized Zone)",
        "VLAN Management",
        "Loopback Interface",
        "Air-gapped Network"
      ],
      "correctIndex": 0,
      "explanation": "DMZ mengisolasi layanan yang terekspos ke publik dari jaringan internal sensitif."
    },
    {
      "id": "kj-7",
      "question": "Serangan di mana penyerang menyisipkan diri di tengah komunikasi dua pihak untuk menyadap atau memodifikasi pesan tanpa disadari disebut...",
      "options": [
        "Brute Force Attack",
        "Man-in-the-Middle (MitM) Attack",
        "Ransomware",
        "Buffer Overflow"
      ],
      "correctIndex": 1,
      "explanation": "MitM mencegat komunikasi di tengah jalur (misal via ARP spoofing atau rogue access point)."
    },
    {
      "id": "kj-8",
      "question": "Mengapa fungsi hash kriptografis (seperti SHA-256) cocok untuk verifikasi integritas file dan penyimpanan password?",
      "options": [
        "Karena hasil hash mudah didekripsi kembali ke plaintext",
        "Karena bersifat satu arah (one-way) dan perubahan kecil pada input menghasilkan nilai hash yang sangat berbeda",
        "Karena ukuran hasil hash selalu lebih besar dari file asli",
        "Karena hash menggantikan protokol TCP/IP"
      ],
      "correctIndex": 1,
      "explanation": "Sifat one-way dan avalanche effect membuat fungsi hash ideal untuk mendeteksi modifikasi data dan verifikasi sandi."
    },
    {
      "id": "kj-9",
      "question": "Firewall yang mampu melacak status koneksi aktif (seperti sesi handshake TCP) adalah...",
      "options": [
        "Stateless Packet Filtering",
        "Stateful Inspection Firewall",
        "Hub Repeater",
        "DNS Resolver"
      ],
      "correctIndex": 1,
      "explanation": "Stateful Inspection Firewall menyimpan tabel state koneksi aktif sehingga memahami konteks sesi komunikasi."
    },
    {
      "id": "kj-10",
      "question": "Protokol yang mengamankan komunikasi web (HTTPS) dengan sertifikat digital dan enkripsi data adalah...",
      "options": [
        "TLS (Transport Layer Security)",
        "Telnet",
        "FTP",
        "ICMP"
      ],
      "correctIndex": 0,
      "explanation": "TLS (penerus SSL) menyediakan otentikasi server/klien, kerahasiaan, dan integritas pada koneksi HTTPS."
    },
    {
      "id": "kj-11",
      "question": "Konsep 'Non-Repudiation' (Nirsangkal) dalam keamanan informasi berarti...",
      "options": [
        "Pengirim atau pelaku transaksi tidak dapat menyangkal bahwa ia telah mengirim pesan atau melakukan tindakan tersebut",
        "Data selalu tersedia 24 jam",
        "Password tidak perlu dienkripsi",
        "Server tidak menyimpan log sama sekali"
      ],
      "correctIndex": 0,
      "explanation": "Non-repudiation umumnya dicapai melalui tanda tangan digital (digital signature) menggunakan kunci privat pengirim."
    },
    {
      "id": "kj-12",
      "question": "Prinsip 'Defense in Depth' (Pertahanan Berlapis) dalam keamanan jaringan berarti...",
      "options": [
        "Mengandalkan satu perangkat firewall termahal saja",
        "Menerapkan beberapa lapisan kontrol keamanan (jaringan, host, aplikasi, data, fisik) sehingga jika satu lapis ditembus, lapisan lain tetap melindungi",
        "Menonaktifkan seluruh koneksi internet perusahaan",
        "Membeli antivirus dari satu vendor tanpa pelatihan pengguna"
      ],
      "correctIndex": 1,
      "explanation": "Defense in Depth mengurangi single point of failure dengan mengombinasikan kontrol teknis, administratif, dan fisik."
    },
    {
      "id": "kj-13",
      "question": "Dalam proses otentikasi Multi-Factor Authentication (MFA), manakah kombinasi yang memenuhi syarat dua faktor berbeda?",
      "options": [
        "Password dan PIN yang sama-sama diingat",
        "Password (Something you know) + Kode OTP dari token/aplikasi ponsel (Something you have)",
        "Nama pengguna dan alamat email",
        "Dua pertanyaan keamanan tertulis"
      ],
      "correctIndex": 1,
      "explanation": "MFA harus menggabungkan minimal dua kategori berbeda: knowledge (tahu), possession (miliki), atau inherence (biometrik)."
    },
    {
      "id": "kj-14",
      "question": "Perbedaan antara Authentication dan Authorization adalah...",
      "options": [
        "Authentication memverifikasi identitas pengguna ('siapa Anda'), sedangkan Authorization menentukan hak akses/izin pengguna ('apa yang boleh Anda lakukan')",
        "Authorization selalu dilakukan sebelum Authentication",
        "Keduanya adalah proses enkripsi file",
        "Authentication hanya untuk admin jaringan"
      ],
      "correctIndex": 0,
      "explanation": "Autentikasi membuktikan identitas (login), sedangkan otorisasi memeriksa izin akses sumber daya setelah identitas terverifikasi."
    },
    {
      "id": "kj-15",
      "question": "Teknik penyerangan dengan membanjiri jaringan lokal menggunakan pesan ARP palsu untuk mengalihkan trafik korban melalui perangkat penyerang disebut...",
      "options": [
        "ARP Spoofing / ARP Poisoning",
        "SQL Injection",
        "Cross-Site Scripting",
        "DNS Tunneling"
      ],
      "correctIndex": 0,
      "explanation": "ARP Spoofing memanipulasi tabel ARP korban dan gateway sehingga paket melewati mesin penyerang (MitM)."
    },
    {
      "id": "kj-16",
      "question": "Serangan SYN Flood memanfaatkan mekanisme protokol TCP dengan cara...",
      "options": [
        "Mengirimkan banyak paket SYN tanpa pernah menyelesaikan langkah akhir ACK pada three-way handshake sehingga tabel koneksi setengah-terbuka server penuh",
        "Mengubah isi database SQL melalui form login",
        "Menebak password Wi-Fi secara offline",
        "Mengirim lampiran email bervirus"
      ],
      "correctIndex": 0,
      "explanation": "SYN Flood membuat server mengalokasikan memori untuk koneksi half-open hingga tidak mampu melayani koneksi sah."
    },
    {
      "id": "kj-17",
      "question": "Alat atau teknik yang digunakan administrator maupun penguji keamanan untuk memindai port terbuka dan layanan aktif pada host target adalah...",
      "options": [
        "Port Scanning (misal Nmap)",
        "Defragmentasi Disk",
        "DNS Caching",
        "Load Balancing"
      ],
      "correctIndex": 0,
      "explanation": "Port scanning (seperti Nmap) mengidentifikasi port TCP/UDP terbuka, versi layanan, dan potensi permukaan serangan."
    },
    {
      "id": "kj-18",
      "question": "Mengapa protokol Telnet dan FTP standar dianggap tidak aman untuk administrasi server jarak jauh?",
      "options": [
        "Karena mengirimkan username, password, dan data dalam bentuk teks jelas (plaintext) tanpa enkripsi",
        "Karena hanya bekerja di jaringan nirkabel",
        "Karena menggunakan enkripsi 4096-bit yang terlalu lambat",
        "Karena tidak mendukung alamat IPv4"
      ],
      "correctIndex": 0,
      "explanation": "Telnet dan FTP tidak terenkripsi sehingga rentan penyadapan (sniffing); gantinya gunakan SSH dan SFTP/FTPS."
    },
    {
      "id": "kj-19",
      "question": "Protokol pengganti Telnet yang menyediakan akses remote shell terenkripsi pada port standar TCP 22 adalah...",
      "options": [
        "SSH (Secure Shell)",
        "SNMPv1",
        "TFTP",
        "HTTP"
      ],
      "correctIndex": 0,
      "explanation": "SSH mengamankan sesi remote terminal dan transfer file (SCP/SFTP) dengan enkripsi kuat."
    },
    {
      "id": "kj-20",
      "question": "Dalam kriptografi simetris modern, algoritma standar industri yang paling banyak digunakan untuk mengenkripsi data berkecepatan tinggi adalah...",
      "options": [
        "AES (Advanced Encryption Standard)",
        "DES 56-bit",
        "MD5",
        "Base64"
      ],
      "correctIndex": 0,
      "explanation": "AES (128/192/256-bit) adalah standar enkripsi simetris yang aman dan cepat, menggantikan DES yang sudah usang."
    },
    {
      "id": "kj-21",
      "question": "Perhatikan opsi berikut: manakah yang BUKAN algoritma enkripsi, melainkan skema pengkodean (encoding) sehingga tidak memberikan kerahasiaan?",
      "options": [
        "AES-256",
        "RSA-2048",
        "Base64",
        "ChaCha20"
      ],
      "correctIndex": 2,
      "explanation": "Base64 hanya mengubah data biner menjadi teks ASCII agar aman ditransmisikan; siapa pun dapat men-decode tanpa kunci."
    },
    {
      "id": "kj-22",
      "question": "Dalam infrastruktur kunci publik (PKI), peran Certificate Authority (CA) adalah...",
      "options": [
        "Menerbitkan, menandatangani, dan memverifikasi sertifikat digital guna memastikan keaslian kepemilikan public key",
        "Menyimpan password plaintext seluruh pengguna internet",
        "Menggantikan fungsi router di kantor",
        "Menghapus virus dari hard disk klien"
      ],
      "correctIndex": 0,
      "explanation": "CA bertindak sebagai pihak ketiga tepercaya yang memvalidasi identitas pemilik sertifikat digital SSL/TLS."
    },
    {
      "id": "kj-23",
      "question": "Apa fungsi penambahan 'Salt' (nilai acak unik) sebelum melakukan hashing password di database?",
      "options": [
        "Mencegah serangan Rainbow Table dan memastikan dua pengguna dengan password sama memiliki hasil hash berbeda",
        "Membuat password lebih pendek",
        "Memungkinkan admin melihat password asli pengguna",
        "Mempercepat koneksi Wi-Fi"
      ],
      "correctIndex": 0,
      "explanation": "Salting menggagalkan tabel hash pra-komputasi (rainbow table) dan memaksa penyerang melakukan brute-force per akun."
    },
    {
      "id": "kj-24",
      "question": "Standar keamanan jaringan nirkabel (Wi-Fi) yang sudah terbukti lemah dan sangat mudah diretas dalam hitungan menit sehingga tidak boleh lagi digunakan adalah...",
      "options": [
        "WEP (Wired Equivalent Privacy)",
        "WPA2-AES",
        "WPA3-SAE",
        "802.1X Enterprise"
      ],
      "correctIndex": 0,
      "explanation": "WEP memiliki kelemahan fatal pada Initialization Vector (IV) RC4 yang pendek sehingga mudah dipecahkan."
    },
    {
      "id": "kj-25",
      "question": "Keunggulan utama standar keamanan Wi-Fi WPA3 dibanding WPA2-PSK adalah penggunaan protokol SAE (Simultaneous Authentication of Equals) yang...",
      "options": [
        "Melindungi dari serangan tebak kata sandi offline (offline dictionary attack) dan menyediakan forward secrecy",
        "Menghilangkan kebutuhan kata sandi sama sekali",
        "Hanya bekerja pada kabel LAN tembaga",
        "Menurunkan kecepatan transfer data menjadi 1 Mbps"
      ],
      "correctIndex": 0,
      "explanation": "WPA3-Personal menggunakan Dragonfly/SAE untuk mencegah serangan offline cracking terhadap handshake 4-arah."
    },
    {
      "id": "kj-26",
      "question": "Serangan di mana penyerang membuat titik akses Wi-Fi palsu dengan nama SSID identik dengan Wi-Fi resmi (misal Wi-Fi kafe atau kantor) untuk mencuri kredensial disebut...",
      "options": [
        "Evil Twin Attack",
        "SQL Injection",
        "Ping of Death",
        "Logic Bomb"
      ],
      "correctIndex": 0,
      "explanation": "Evil Twin menipu perangkat korban agar terhubung ke access point milik penyerang yang menyamar sebagai jaringan sah."
    },
    {
      "id": "kj-27",
      "question": "Protokol VPN yang bekerja pada Network Layer (Layer 3) model OSI untuk mengenkripsi dan mengotentikasi paket IP secara langsung adalah...",
      "options": [
        "IPsec (Internet Protocol Security)",
        "HTTP",
        "SMTP",
        "ARP"
      ],
      "correctIndex": 0,
      "explanation": "IPsec (dengan protokol AH dan ESP serta pertukaran kunci IKE) umum dipakai untuk VPN site-to-site maupun remote access."
    },
    {
      "id": "kj-28",
      "question": "Perbedaan antara VPN Tunnel Mode dan Transport Mode pada IPsec adalah...",
      "options": [
        "Tunnel Mode mengenkripsi seluruh paket IP asli (header + payload) dan membungkusnya dengan header IP baru, sedangkan Transport Mode hanya mengenkripsi payload",
        "Transport Mode hanya untuk jaringan tanpa kabel",
        "Tunnel Mode tidak menggunakan enkripsi sama sekali",
        "Keduanya identik pada seluruh konfigurasi"
      ],
      "correctIndex": 0,
      "explanation": "Tunnel Mode menyembunyikan alamat IP internal asli (umum untuk gateway-to-gateway VPN), sedangkan Transport Mode untuk komunikasi host-to-host."
    },
    {
      "id": "kj-29",
      "question": "Sistem perangkap jaringan yang sengaja dirancang tampak rentan untuk memancing penyerang agar administrator dapat mempelajari teknik dan pola serangannya disebut...",
      "options": [
        "Honeypot",
        "Load Balancer",
        "Proxy Cache",
        "NAT Gateway"
      ],
      "correctIndex": 0,
      "explanation": "Honeypot mengalihkan perhatian penyerang dari aset produksi dan mengumpulkan intelijen ancaman (threat intelligence)."
    },
    {
      "id": "kj-30",
      "question": "Perangkat lunak berbahaya yang mengenkripsi seluruh file korban lalu menuntut tebusan uang agar kunci dekripsi diberikan disebut...",
      "options": [
        "Ransomware",
        "Adware",
        "Cookie",
        "Firewall"
      ],
      "correctIndex": 0,
      "explanation": "Ransomware menyandera data/sistem dengan enkripsi; mitigasi utamanya adalah backup offline (3-2-1), patching, dan segmentasi jaringan."
    },
    {
      "id": "kj-31",
      "question": "Serangan aplikasi web di mana penyerang menyisipkan perintah basis data berbahaya melalui kolom input yang tidak divalidasi adalah...",
      "options": [
        "SQL Injection (SQLi)",
        "DDoS",
        "ARP Poisoning",
        "Port Scanning"
      ],
      "correctIndex": 0,
      "explanation": "SQL Injection terjadi ketika input pengguna digabungkan langsung ke kueri SQL; pencegahannya dengan Prepared Statements / Parameterized Queries."
    },
    {
      "id": "kj-32",
      "question": "Serangan web di mana skrip berbahaya (biasanya JavaScript) disuntikkan ke halaman tepercaya dan dieksekusi di browser pengguna lain disebut...",
      "options": [
        "Cross-Site Scripting (XSS)",
        "DNS Spoofing",
        "MAC Flooding",
        "Smurf Attack"
      ],
      "correctIndex": 0,
      "explanation": "XSS memungkinkan pencurian cookie sesi atau manipulasi tampilan halaman pada browser korban; dicegah dengan output encoding dan CSP."
    },
    {
      "id": "kj-33",
      "question": "Apa fungsi utama Web Application Firewall (WAF) dibandingkan firewall jaringan tradisional?",
      "options": [
        "Memeriksa lalu lintas HTTP/HTTPS pada Layer 7 untuk memblokir serangan aplikasi web seperti SQLi dan XSS",
        "Mengatur kabel listrik di ruang server",
        "Menggantikan switch Layer 2 di LAN",
        "Mengompresi gambar di server"
      ],
      "correctIndex": 0,
      "explanation": "WAF memahami payload aplikasi web (HTTP headers, URI, body) sehingga mampu mendeteksi pola serangan aplikasi Layer 7."
    },
    {
      "id": "kj-34",
      "question": "Metode deteksi pada IDS/IPS yang membandingkan lalu lintas jaringan dengan basis data pola serangan yang sudah diketahui sebelumnya disebut...",
      "options": [
        "Signature-based Detection",
        "Anomaly-based Detection",
        "Heuristic Guessing",
        "Manual Inspection"
      ],
      "correctIndex": 0,
      "explanation": "Signature-based sangat akurat untuk serangan yang dikenal, namun kurang efektif terhadap serangan baru (Zero-Day) dibanding Anomaly-based."
    },
    {
      "id": "kj-35",
      "question": "Apa yang dimaksud dengan 'Zero-Day Vulnerability'?",
      "options": [
        "Celah keamanan pada perangkat lunak yang baru ditemukan dan belum memiliki patch perbaikan resmi dari vendor",
        "Sistem yang baru diinstal nol hari yang lalu dan bebas bug",
        "Serangan yang hanya terjadi pada tengah malam",
        "Jadwal backup harian pada pukul 00.00"
      ],
      "correctIndex": 0,
      "explanation": "Zero-day berarti vendor memiliki 'nol hari' waktu untuk memperbaiki celah tersebut sebelum dieksploitasi penyerang."
    },
    {
      "id": "kj-36",
      "question": "Dalam keamanan jaringan, segmentasi jaringan menggunakan VLAN dan subnetting bermanfaat untuk...",
      "options": [
        "Membatasi pergerakan menyamping (lateral movement) penyerang jika satu segmen jaringan berhasil disusupi",
        "Membuat semua komputer saling terhubung tanpa batas",
        "Menghapus alamat IP pada router",
        "Meningkatkan risiko broadcast storm"
      ],
      "correctIndex": 0,
      "explanation": "Segmentasi memisahkan zona sensitif (misal server keuangan, IoT, tamu) sehingga insiden di satu zona tidak langsung menjalar ke seluruh jaringan."
    },
    {
      "id": "kj-37",
      "question": "Model arsitektur keamanan modern 'Zero Trust' berpegang pada prinsip utama...",
      "options": [
        "Never trust, always verify — tidak ada pengguna atau perangkat yang dipercaya otomatis meskipun berada di dalam jaringan internal",
        "Percaya penuh pada semua perangkat di dalam LAN kantor",
        "Hanya memverifikasi pengguna saat pertama kali direkrut",
        "Menghapus semua sistem otentikasi"
      ],
      "correctIndex": 0,
      "explanation": "Zero Trust memverifikasi setiap permintaan akses secara eksplisit berdasarkan identitas, status perangkat, dan prinsip least privilege."
    },
    {
      "id": "kj-38",
      "question": "Serangan rekayasa sosial (Social Engineering) yang menargetkan eksekutif atau pejabat tinggi perusahaan secara spesifik melalui email yang sangat meyakinkan disebut...",
      "options": [
        "Whaling (atau Spear Phishing)",
        "Brute Force",
        "SYN Flood",
        "MAC Spoofing"
      ],
      "correctIndex": 0,
      "explanation": "Spear Phishing menargetkan individu tertentu, dan Whaling khusus menargetkan eksekutif puncak ('big fish')."
    },
    {
      "id": "kj-39",
      "question": "Sistem SIEM (Security Information and Event Management) dalam pusat operasi keamanan (SOC) berfungsi untuk...",
      "options": [
        "Mengumpulkan, mengkorelasikan, dan menganalisis log keamanan dari berbagai perangkat jaringan dan server secara terpusat",
        "Menggantikan kabel UTP dengan Wi-Fi",
        "Membuat desain antarmuka aplikasi mobile",
        "Menghitung gaji tim keamanan"
      ],
      "correctIndex": 0,
      "explanation": "SIEM menyatukan log dari firewall, IDS, server, dan endpoint untuk mendeteksi pola serangan kompleks secara real-time."
    },
    {
      "id": "kj-40",
      "question": "Serangan terhadap DNS di mana penyerang memasukkan data catatan DNS palsu ke cache server DNS sehingga pengguna diarahkan ke situs palsu disebut...",
      "options": [
        "DNS Cache Poisoning (DNS Spoofing)",
        "BGP Hijacking",
        "Ping Sweep",
        "Keylogger"
      ],
      "correctIndex": 0,
      "explanation": "DNS Cache Poisoning membelokkan resolusi nama domain ke alamat IP penyerang; mitigasinya antara lain menggunakan DNSSEC."
    },
    {
      "id": "kj-41",
      "question": "Pada keamanan switch Layer 2, fitur 'Port Security' digunakan untuk mencegah serangan...",
      "options": [
        "MAC Flooding dan penyambungan perangkat tidak sah ke port switch dengan membatasi jumlah/alamat MAC yang diizinkan",
        "SQL Injection pada database",
        "Phishing melalui email",
        "Ransomware pada lampiran PDF"
      ],
      "correctIndex": 0,
      "explanation": "Port Security membatasi MAC address per port switch sehingga mencegah CAM table overflow dan perangkat rogue."
    },
    {
      "id": "kj-42",
      "question": "Dalam manajemen kerentanan (Vulnerability Management), perbedaan antara Vulnerability Assessment dan Penetration Testing (Pentest) adalah...",
      "options": [
        "Vulnerability Assessment memindai dan mendaftar potensi celah keamanan, sedangkan Pentest aktif mengeksploitasi celah untuk mengukur dampak nyata",
        "Pentest hanya membaca dokumen kebijakan tanpa menyentuh sistem",
        "Vulnerability Assessment dilakukan dengan merusak server produksi",
        "Keduanya adalah nama lain dari instalasi antivirus"
      ],
      "correctIndex": 0,
      "explanation": "VA berfokus pada identifikasi luas celah keamanan, sementara Pentest mensimulasikan serangan nyata untuk menguji efektivitas pertahanan."
    },
    {
      "id": "kj-43",
      "question": "Dalam uji penetrasi (Penetration Testing), pengujian di mana penguji tidak diberi informasi internal apa pun tentang sistem target disebut...",
      "options": [
        "Black-box Testing",
        "White-box Testing",
        "Gray-box Testing",
        "Unit Testing"
      ],
      "correctIndex": 0,
      "explanation": "Black-box mensimulasikan penyerang eksternal tanpa pengetahuan internal; White-box memberi akses penuh arsitektur/kode; Gray-box sebagian."
    },
    {
      "id": "kj-44",
      "question": "Aturan firewall 'Implicit Deny' yang ditempatkan di baris paling bawah daftar aturan (ACL) berarti...",
      "options": [
        "Semua lalu lintas yang tidak secara eksplisit diizinkan oleh aturan di atasnya akan ditolak secara otomatis",
        "Semua lalu lintas diizinkan masuk secara default",
        "Firewall dinonaktifkan setiap akhir pekan",
        "Hanya trafik ICMP yang diblokir"
      ],
      "correctIndex": 0,
      "explanation": "Prinsip whitelist/default-deny pada firewall memastikan hanya layanan yang benar-benar diperlukan yang diizinkan melintas."
    },
    {
      "id": "kj-45",
      "question": "Apa tujuan utama dari Network Address Translation (NAT) dari sisi keamanan dasar?",
      "options": [
        "Menyembunyikan struktur alamat IP privat jaringan internal dari internet publik",
        "Mengenkripsi seluruh isi email perusahaan",
        "Menghapus kebutuhan akan password Wi-Fi",
        "Mendeteksi malware di dalam file ZIP"
      ],
      "correctIndex": 0,
      "explanation": "Meskipun bukan pengganti firewall, NAT menyembunyikan topologi IP internal sehingga host internal tidak langsung beralamat publik."
    },
    {
      "id": "kj-46",
      "question": "Dalam penanganan insiden keamanan siber (Incident Response) menurut kerangka NIST SP 800-61, urutan tahapannya adalah...",
      "options": [
        "Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity",
        "Recovery → Preparation → Ignoring → Deletion",
        "Eradication → Preparation → Detection → Coding",
        "Monitoring → Formatting → Selling → Reporting"
      ],
      "correctIndex": 0,
      "explanation": "NIST membagi Incident Response menjadi 4 fase: Persiapan, Deteksi & Analisis, Penahanan/Pemberantasan/Pemulihan, dan Pembelajaran Pasca-Insiden."
    },
    {
      "id": "kj-47",
      "question": "Pada fase Containment dalam Incident Response, tindakan pertama yang tepat saat sebuah komputer terdeteksi terinfeksi malware aktif adalah...",
      "options": [
        "Mengisolasi komputer tersebut dari jaringan (memutus koneksi) tanpa langsung mematikan daya agar bukti forensik di memori tidak hilang",
        "Langsung memformat hard disk tanpa investigasi",
        "Membiarkannya tetap terhubung agar menyebar ke server lain",
        "Mengirimkan pesan berantai ke semua karyawan"
      ],
      "correctIndex": 0,
      "explanation": "Isolasi jaringan menghentikan penyebaran lateral sambil mempertahankan bukti volatil (RAM/koneksi) untuk analisis forensik."
    },
    {
      "id": "kj-48",
      "question": "Standar internasional sistem manajemen keamanan informasi (SMKI / ISMS) yang menjadi acuan sertifikasi keamanan organisasi di seluruh dunia adalah...",
      "options": [
        "ISO/IEC 27001",
        "ISO 9001",
        "IEEE 802.3",
        "RFC 1918"
      ],
      "correctIndex": 0,
      "explanation": "ISO/IEC 27001 menetapkan persyaratan pembangunan, penerapan, pemeliharaan, dan peningkatan berkelanjutan SMKI/ISMS."
    },
    {
      "id": "kj-49",
      "question": "Manakah praktik terbaik pengelolaan kata sandi (Password Policy) menurut panduan modern seperti NIST SP 800-63B?",
      "options": [
        "Menggunakan passphrase yang panjang, unik per layanan, memeriksa terhadap daftar password bocor, dan mengaktifkan MFA",
        "Memakai satu password pendek yang sama di semua situs agar mudah diingat",
        "Menuliskan password di sticky note pada monitor",
        "Membagikan password admin melalui grup chat"
      ],
      "correctIndex": 0,
      "explanation": "Panduan modern menekankan panjang passphrase, keunikan, pengecekan breach database, serta MFA daripada rotasi paksa yang sering membuat password mudah ditebak."
    },
    {
      "id": "kj-50",
      "question": "Dalam manajemen risiko keamanan jaringan, strategi backup '3-2-1' berarti...",
      "options": [
        "Memiliki minimal 3 salinan data, pada 2 jenis media penyimpanan berbeda, dengan minimal 1 salinan disimpan di lokasi terpisah/offline (off-site)",
        "Backup dilakukan 3 kali dalam 2 tahun oleh 1 orang",
        "Menghapus 3 file setiap 2 jam pada 1 server",
        "Menggunakan 3 firewall, 2 router, dan 1 kabel"
      ],
      "correctIndex": 0,
      "explanation": "Aturan 3-2-1 memastikan data tetap dapat dipulihkan meskipun terjadi kegagalan media lokal, bencana fisik, maupun serangan ransomware."
    },
    {
      "id": "kj-ut-1",
      "question": "Lingkup perlindungan informasi beserta elemen pentingnya, termasuk sistem dan perangkat keras yang menyimpan serta mentransmisikan informasi tersebut merupakan definisi dari...",
      "options": [
        "Keamanan Cyberspace",
        "Network Security",
        "CIA Triad",
        "Keamanan Informasi"
      ],
      "correctIndex": 3,
      "explanation": "Keamanan informasi secara spesifik mencakup perlindungan informasi dan seluruh elemen pendukungnya, termasuk sistem dan perangkat keras penyimpan/transmisi. Keamanan cyberspace lebih luas, mencakup domain global infrastruktur yang saling bergantung."
    },
    {
      "id": "kj-ut-2",
      "question": "Model keamanan yang mendasari perlindungan informasi melalui tiga prinsip dasar yaitu Confidentiality, Integrity, dan Availability dikenal sebagai...",
      "options": [
        "CIA Triad",
        "Access Control",
        "Defense in Depth",
        "Security Policy"
      ],
      "correctIndex": 0,
      "explanation": "CIA Triad merupakan model keamanan inti yang terdiri dari kerahasiaan (Confidentiality), integritas (Integrity), dan ketersediaan (Availability) sebagai tiga pilar utama perlindungan informasi."
    },
    {
      "id": "kj-ut-3",
      "question": "Prinsip keamanan informasi yang memastikan bahwa data hanya dapat diakses oleh pihak yang berwenang merupakan pengertian dari...",
      "options": [
        "Authentication",
        "Integrity",
        "Availability",
        "Confidentiality"
      ],
      "correctIndex": 3,
      "explanation": "Confidentiality atau kerahasiaan menjamin bahwa informasi hanya dapat diakses oleh individu atau sistem yang memiliki otorisasi, mencegah pengungkapan kepada pihak yang tidak berwenang."
    },
    {
      "id": "kj-ut-4",
      "question": "Prinsip keamanan yang menjamin bahwa informasi tidak diubah secara tidak sah selama penyimpanan maupun transmisi disebut...",
      "options": [
        "Confidentiality",
        "Integrity",
        "Availability",
        "Non-repudiation"
      ],
      "correctIndex": 1,
      "explanation": "Integrity memastikan keutuhan data, artinya informasi tetap akurat dan tidak dimodifikasi oleh pihak yang tidak berhak, baik saat disimpan maupun dikirimkan."
    },
    {
      "id": "kj-ut-5",
      "question": "Domain global dalam lingkungan informasi yang terdiri dari jaringan infrastruktur teknologi informasi yang saling bergantung dikenal dengan istilah...",
      "options": [
        "Network Domain",
        "Internet",
        "Intranet",
        "Cyberspace"
      ],
      "correctIndex": 3,
      "explanation": "Cyberspace didefinisikan sebagai domain global yang mencakup seluruh infrastruktur teknologi informasi yang saling terhubung dan bergantung satu sama lain, bukan sekadar jaringan internet."
    },
    {
      "id": "kj-ut-6",
      "question": "Berikut ini yang bukan merupakan elemen dari CIA Triad adalah...",
      "options": [
        "Confidentiality",
        "Integrity",
        "Authorization",
        "Availability"
      ],
      "correctIndex": 2,
      "explanation": "CIA Triad terdiri dari tiga elemen inti yaitu Confidentiality, Integrity, dan Availability. Authorization atau otorisasi merupakan mekanisme kontrol akses, bukan bagian dari tiga pilar CIA Triad."
    },
    {
      "id": "kj-ut-7",
      "question": "Segala sesuatu yang memiliki potensi menyebabkan kerugian pada aset informasi melalui akses tidak sah, pengungkapan, modifikasi, atau perusakan disebut...",
      "options": [
        "Kerentanan",
        "Ancaman",
        "Serangan",
        "Risiko"
      ],
      "correctIndex": 1,
      "explanation": "Ancaman merupakan potensi bahaya yang dapat mengeksploitasi kerentanan untuk menyebabkan kerugian pada aset informasi. Berbeda dengan kerentanan yang merupakan kelemahan, dan risiko yang merupakan kombinasi ancaman dan kerentanan."
    },
    {
      "id": "kj-ut-8",
      "question": "Kelemahan pada sistem, prosedur keamanan, kontrol internal, atau implementasi yang dapat dieksploitasi oleh ancaman dikenal sebagai...",
      "options": [
        "Ancaman",
        "Kerentanan",
        "Risiko",
        "Eksploitasi"
      ],
      "correctIndex": 1,
      "explanation": "Kerentanan adalah celah atau kelemahan dalam sistem yang dapat dimanfaatkan oleh ancaman. Konsep ini berbeda dengan ancaman yang merupakan sumber bahaya, dan risiko yang merupakan probabilitas dampak kerugian."
    },
    {
      "id": "kj-ut-9",
      "question": "Kemungkinan terjadinya dampak kerugian yang dihasilkan dari kombinasi antara ancaman dan kerentanan merupakan definisi dari...",
      "options": [
        "Ancaman",
        "Kerentanan",
        "Risiko",
        "Insiden"
      ],
      "correctIndex": 2,
      "explanation": "Risiko merupakan hasil perpaduan antara adanya ancaman dan kerentanan yang dapat dieksploitasi. Semakin besar ancaman dan semakin tinggi kerentanan, semakin besar pula tingkat risiko yang dihadapi."
    },
    {
      "id": "kj-ut-10",
      "question": "Upaya memperoleh informasi dengan memantau transmisi data tanpa mengubah atau memodifikasi aliran data tersebut merupakan karakteristik dari...",
      "options": [
        "Man-in-the-Middle",
        "Serangan Aktif",
        "Serangan Pasif",
        "Denial of Service"
      ],
      "correctIndex": 2,
      "explanation": "Serangan pasif bertujuan menyadap atau memantau transmisi data tanpa memodifikasi aliran data, sehingga sulit dideteksi karena tidak meninggalkan jejak perubahan pada sistem."
    },
    {
      "id": "kj-ut-11",
      "question": "Jenis serangan yang berupaya memodifikasi aliran data atau menciptakan aliran palsu dengan tujuan mengganggu operasi sistem termasuk dalam kategori...",
      "options": [
        "Serangan Aktif",
        "Serangan Pasif",
        "Reconnaissance",
        "Social Engineering"
      ],
      "correctIndex": 0,
      "explanation": "Serangan aktif melibatkan modifikasi aliran data atau penciptaan data palsu yang dapat dideteksi karena meninggalkan jejak perubahan. Ini berbeda dengan serangan pasif yang hanya memantau tanpa mengubah data."
    },
    {
      "id": "kj-ut-12",
      "question": "Perbedaan mendasar antara serangan pasif dan serangan aktif terletak pada...",
      "options": [
        "Target serangan",
        "Modifikasi aliran data",
        "Alat yang digunakan",
        "Tingkat kesulitan deteksi"
      ],
      "correctIndex": 1,
      "explanation": "Serangan pasif tidak memodifikasi aliran data, hanya memantau transmisi. Sebaliknya, serangan aktif melibatkan modifikasi data atau penciptaan aliran palsu. Inilah pembeda utama keduanya, bukan tingkat kesulitan deteksi atau target serangan."
    },
    {
      "id": "kj-ut-13",
      "question": "Fase pengumpulan informasi awal tentang target secara pasif maupun aktif sebelum melancarkan serangan dikenal sebagai...",
      "options": [
        "Scanning",
        "Gaining Access",
        "Reconnaissance",
        "Covering Tracks"
      ],
      "correctIndex": 2,
      "explanation": "Reconnaissance merupakan tahap pertama dalam metodologi serangan cyber, bertujuan mengumpulkan informasi tentang target. Fase ini bisa dilakukan secara pasif tanpa interaksi langsung dengan target, atau aktif dengan probing."
    },
    {
      "id": "kj-ut-14",
      "question": "Proses mengidentifikasi port, layanan, dan sistem operasi yang berjalan pada target untuk menemukan titik masuk potensial merupakan tahapan...",
      "options": [
        "Scanning",
        "Reconnaissance",
        "Gaining Access",
        "Maintaining Access"
      ],
      "correctIndex": 0,
      "explanation": "Scanning adalah fase teknis setelah reconnaissance, menggunakan tools untuk memetakan port terbuka, layanan aktif, dan versi sistem operasi target guna mengidentifikasi kerentanan yang dapat dieksploitasi."
    },
    {
      "id": "kj-ut-15",
      "question": "Upaya mempertahankan kendali atas sistem yang telah berhasil diretas dengan memasang pintu belakang atau rootkit termasuk dalam fase...",
      "options": [
        "Maintaining Access",
        "Gaining Access",
        "Covering Tracks",
        "Reconnaissance"
      ],
      "correctIndex": 0,
      "explanation": "Maintaining access bertujuan mempertahankan akses ke sistem yang sudah berhasil diretas, biasanya dengan memasang backdoor, rootkit, atau trojan agar penyerang dapat kembali mengakses sistem tersebut di kemudian hari."
    },
    {
      "id": "kj-ut-16",
      "question": "Tahap akhir metodologi serangan cyber di mana penyerang menghapus log dan menghilangkan jejak aktivitas untuk menghindari deteksi disebut...",
      "options": [
        "Gaining Access",
        "Maintaining Access",
        "Reconnaissance",
        "Covering Tracks"
      ],
      "correctIndex": 3,
      "explanation": "Covering tracks adalah fase menghilangkan bukti serangan dengan membersihkan log sistem, menghapus file sementara, dan menyembunyikan aktivitas agar tidak terlacak oleh administrator sistem maupun investigator forensik."
    },
    {
      "id": "kj-ut-17",
      "question": "Tahap di mana penyerang menerobos sistem target menggunakan eksploitasi terhadap kerentanan yang ditemukan pada fase sebelumnya disebut...",
      "options": [
        "Gaining Access",
        "Scanning",
        "Maintaining Access",
        "Covering Tracks"
      ],
      "correctIndex": 0,
      "explanation": "Gaining access merupakan tahap kritis di mana penyerang berhasil masuk ke sistem dengan mengeksploitasi kerentanan yang teridentifikasi saat scanning. Ini adalah titik di mana serangan benar-benar terjadi dan akses tidak sah diperoleh."
    },
    {
      "id": "kj-ut-18",
      "question": "Fase dalam metodologi serangan cyber di mana penyerang berusaha meningkatkan level hak akses dari pengguna biasa menjadi administrator untuk memperoleh kendali penuh atas sistem yang telah diretas disebut...",
      "options": [
        "Escalating Privileges",
        "Gaining Access",
        "Maintaining Access",
        "Clearing Tracks"
      ],
      "correctIndex": 0,
      "explanation": "Fase escalating privileges terjadi ketika penyerang yang telah berhasil mendapatkan akses awal ke sistem berupaya meningkatkan level hak aksesnya menjadi administrator atau root. Hal ini memungkinkan penyerang memperoleh kendali penuh atas sistem, menginstal perangkat lunak, mengakses data sensitif, dan melakukan modifikasi sistem yang lebih dalam. Sementara itu, gaining access adalah fase menerobos masuk, maintaining access adalah fase mempertahankan kendali, dan clearing tracks adalah fase menghilangkan jejak."
    },
    {
      "id": "kj-ut-19",
      "question": "Perangkat lunak berbahaya yang dirancang untuk menyusup, merusak, atau mencuri data dari sistem komputer tanpa izin pengguna dikenal sebagai...",
      "options": [
        "Malware",
        "Phishing",
        "Denial of Service",
        "Man-in-the-Middle"
      ],
      "correctIndex": 0,
      "explanation": "Malware adalah istilah umum untuk perangkat lunak berbahaya yang mencakup virus, worm, trojan, ransomware, dan spyware yang bertujuan merusak atau mencuri data."
    },
    {
      "id": "kj-ut-20",
      "question": "Serangan yang bertujuan membuat layanan atau sumber daya jaringan tidak tersedia bagi pengguna yang sah dengan membanjiri lalu lintas permintaan disebut...",
      "options": [
        "Phishing",
        "SQL Injection",
        "Denial of Service",
        "Session Hijacking"
      ],
      "correctIndex": 2,
      "explanation": "Denial of Service (DoS) melumpuhkan ketersediaan layanan dengan membanjiri server atau jaringan target menggunakan volume permintaan yang sangat besar sehingga tidak mampu melayani pengguna sah."
    },
    {
      "id": "kj-ut-21",
      "question": "Teknik rekayasa sosial yang mengelabui pengguna agar memberikan informasi sensitif melalui media elektronik dengan menyamar sebagai entitas tepercaya merupakan pengertian dari...",
      "options": [
        "Phishing",
        "Malware",
        "Brute Force Attack",
        "Buffer Overflow"
      ],
      "correctIndex": 0,
      "explanation": "Phishing memanfaatkan manipulasi psikologis dengan mengirimkan email atau pesan palsu yang tampak resmi untuk mengelabui korban agar menyerahkan kredensial atau data sensitif."
    },
    {
      "id": "kj-ut-22",
      "question": "Apa perbedaan utama antara serangan DoS dan DDoS...",
      "options": [
        "DoS menggunakan malware, DDoS menggunakan phishing",
        "DoS berasal dari satu sumber, DDoS berasal dari banyak sumber terdistribusi",
        "DoS menyerang server, DDoS menyerang jaringan",
        "DoS bersifat pasif, DDoS bersifat aktif"
      ],
      "correctIndex": 1,
      "explanation": "DoS dilancarkan dari satu sistem penyerang terhadap target, sedangkan DDoS memanfaatkan banyak sistem yang telah dikompromikan (botnet) untuk menyerang target secara bersamaan dan terdistribusi."
    },
    {
      "id": "kj-ut-23",
      "question": "Seorang karyawan menerima email yang tampak berasal dari bank tempatnya menabung, memintanya mengklik tautan untuk memperbarui data nasabah. Tautan tersebut mengarah ke situs tiruan yang identik dengan situs asli bank. Serangan ini termasuk dalam kategori...",
      "options": [
        "Spear Phishing",
        "Man-in-the-Middle",
        "ARP Spoofing",
        "DNS Spoofing"
      ],
      "correctIndex": 0,
      "explanation": "Email mengelabui karyawan dengan menyamar sebagai bank untuk mencuri data melalui situs tiruan, yang merupakan ciri khas serangan phishing, khususnya spear phishing karena menargetkan individu spesifik."
    },
    {
      "id": "kj-ut-24",
      "question": "Berikut ini yang bukan merupakan karakteristik serangan Man-in-the-Middle adalah...",
      "options": [
        "Penyerang menyadap komunikasi antara dua pihak",
        "Penyerang dapat mengubah isi komunikasi yang disadap",
        "Kedua pihak meyakini mereka saling berhubungan langsung",
        "Penyerang membanjiri server dengan permintaan palsu"
      ],
      "correctIndex": 3,
      "explanation": "Membanjiri server dengan permintaan palsu merupakan karakteristik serangan Denial of Service, bukan Man-in-the-Middle yang fokus pada intersepsi dan manipulasi komunikasi antar dua pihak."
    },
    {
      "id": "kj-ut-25",
      "question": "Teknik mengirim pesan Address Resolution Protocol palsu untuk mengaitkan alamat IP penyerang dengan alamat MAC perangkat target dalam jaringan lokal disebut...",
      "options": [
        "DNS Spoofing",
        "ARP Spoofing",
        "Session Hijacking",
        "SQL Injection"
      ],
      "correctIndex": 1,
      "explanation": "ARP Spoofing mengeksploitasi kelemahan protokol ARP yang tidak memiliki mekanisme autentikasi, sehingga penyerang dapat mengirimkan pesan ARP palsu untuk mengalihkan lalu lintas data."
    },
    {
      "id": "kj-ut-26",
      "question": "Seorang penyerang berhasil mengalihkan permintaan DNS pengguna ke server palsu yang ia kendalikan dengan menyuntikkan data palsu ke dalam cache resolver. Teknik serangan ini dikenal sebagai...",
      "options": [
        "ARP Spoofing",
        "Session Hijacking",
        "DNS Spoofing",
        "Brute Force Attack"
      ],
      "correctIndex": 2,
      "explanation": "DNS Spoofing atau DNS cache poisoning memanipulasi cache resolver DNS dengan entri palsu sehingga nama domain yang sah diarahkan ke alamat IP yang dikuasai penyerang."
    },
    {
      "id": "kj-ut-27",
      "question": "Perbedaan utama antara ARP Spoofing dan DNS Spoofing terletak pada...",
      "options": [
        "ARP Spoofing bekerja di lapisan network, DNS Spoofing di lapisan transport",
        "ARP Spoofing memalsukan pemetaan IP ke MAC, DNS Spoofing memalsukan pemetaan nama domain ke IP",
        "ARP Spoofing menggunakan malware, DNS Spoofing menggunakan phishing",
        "ARP Spoofing menyerang server, DNS Spoofing menyerang client"
      ],
      "correctIndex": 1,
      "explanation": "ARP Spoofing beroperasi pada jaringan lokal dengan memalsukan asosiasi alamat IP dan MAC, sedangkan DNS Spoofing memanipulasi resolusi nama domain menjadi alamat IP palsu pada sistem DNS."
    },
    {
      "id": "kj-ut-28",
      "question": "Pengambilalihan sesi komunikasi yang sah antara dua pihak dengan mencuri session ID atau token autentikasi merupakan definisi dari...",
      "options": [
        "Cross-Site Scripting",
        "Buffer Overflow",
        "Session Hijacking",
        "Man-in-the-Middle"
      ],
      "correctIndex": 2,
      "explanation": "Session hijacking secara spesifik menargetkan pengambilalihan sesi yang sudah terautentikasi dengan mencuri session ID, berbeda dari Man-in-the-Middle yang menyadap dan berpotensi memodifikasi seluruh komunikasi."
    },
    {
      "id": "kj-ut-29",
      "question": "Dalam konteks session hijacking, session ID yang dicuri penyerang biasanya diperoleh melalui...",
      "options": [
        "Enkripsi AES-256",
        "Pengiriman ARP request",
        "Packet sniffing atau cross-site scripting",
        "Pemindaian port"
      ],
      "correctIndex": 2,
      "explanation": "Session ID dapat diperoleh melalui packet sniffing pada jaringan tidak terenkripsi atau melalui serangan XSS yang mengekstrak cookie sesi dari browser korban."
    },
    {
      "id": "kj-ut-30",
      "question": "Berikut ini yang bukan merupakan metode serangan terhadap jaringan adalah...",
      "options": [
        "ARP Spoofing",
        "DNS Spoofing",
        "Session Hijacking",
        "SQL Injection"
      ],
      "correctIndex": 3,
      "explanation": "SQL Injection merupakan serangan yang menargetkan lapisan aplikasi dan basis data server, bukan serangan terhadap infrastruktur atau protokol jaringan secara langsung."
    },
    {
      "id": "kj-ut-31",
      "question": "Teknik menyisipkan kueri SQL berbahaya melalui input aplikasi untuk memanipulasi atau mengakses basis data di sisi server dikenal sebagai...",
      "options": [
        "Cross-Site Scripting",
        "SQL Injection",
        "Buffer Overflow",
        "Brute Force Attack"
      ],
      "correctIndex": 1,
      "explanation": "SQL Injection mengeksploitasi kelemahan validasi input pada aplikasi web sehingga penyerang dapat menjalankan perintah SQL arbitrer terhadap basis data backend."
    },
    {
      "id": "kj-ut-32",
      "question": "Perbedaan utama antara SQL Injection dan Cross-Site Scripting adalah...",
      "options": [
        "SQL Injection menyerang basis data, Cross-Site Scripting menyerang pengguna lain melalui browser",
        "SQL Injection menggunakan JavaScript, Cross-Site Scripting menggunakan SQL",
        "SQL Injection bersifat pasif, Cross-Site Scripting bersifat aktif",
        "SQL Injection hanya terjadi pada server Windows, Cross-Site Scripting pada server Linux"
      ],
      "correctIndex": 0,
      "explanation": "SQL Injection menargetkan basis data di sisi server melalui input yang tidak divalidasi, sedangkan Cross-Site Scripting menyisipkan skrip berbahaya yang dieksekusi di browser pengguna lain untuk mencuri data atau membajak sesi."
    },
    {
      "id": "kj-ut-33",
      "question": "Seorang penyerang mencoba semua kemungkinan kombinasi kredensial secara sistematis untuk mendapatkan akses ke akun administrator. Metode ini termasuk dalam kategori...",
      "options": [
        "Dictionary Attack",
        "Brute Force Attack",
        "Phishing",
        "Session Hijacking"
      ],
      "correctIndex": 1,
      "explanation": "Brute force attack mencoba seluruh kemungkinan kombinasi karakter secara sistematis tanpa bergantung pada daftar kata tertentu, berbeda dari dictionary attack yang hanya mencoba kata-kata dari kamus yang telah disusun."
    },
    {
      "id": "kj-ut-34",
      "question": "Kondisi di mana program menulis data melebihi kapasitas buffer yang dialokasikan sehingga menimpa memori yang berdekatan dan memungkinkan eksekusi kode arbitrer disebut...",
      "options": [
        "SQL Injection",
        "Cross-Site Scripting",
        "Race Condition",
        "Buffer Overflow"
      ],
      "correctIndex": 3,
      "explanation": "Buffer overflow terjadi ketika data yang ditulis ke buffer melampaui batas alokasi memori, menimpa area memori di sekitarnya dan berpotensi mengizinkan penyerang mengeksekusi kode arbitrer."
    },
    {
      "id": "kj-ut-35",
      "question": "Dalam praktikum serangan terhadap sistem server, teknik yang mengirimkan data berukuran sangat besar sebagai parameter input hingga program tidak mampu menanganinya dan mengeksekusi kode berbahaya merupakan demonstrasi dari...",
      "options": [
        "SQL Injection",
        "Cross-Site Scripting",
        "Buffer Overflow",
        "Brute Force Attack"
      ],
      "correctIndex": 2,
      "explanation": "Buffer overflow terjadi ketika program menerima data melebihi kapasitas buffer yang disediakan, sehingga data berlebih menimpa area memori di sekitarnya dan dapat dimanfaatkan penyerang untuk mengeksekusi kode arbitrer yang ia tanamkan."
    },
    {
      "id": "kj-ut-36",
      "question": "Seorang penetration tester menguji aplikasi web dengan memasukkan skrip JavaScript pada kolom komentar, dan skrip tersebut kemudian tereksekusi di browser pengunjung lain yang membuka halaman tersebut. Serangan yang diujikan adalah...",
      "options": [
        "SQL Injection",
        "Cross-Site Scripting",
        "Buffer Overflow",
        "Session Hijacking"
      ],
      "correctIndex": 1,
      "explanation": "Cross-Site Scripting (XSS) melibatkan penyisipan skrip berbahaya ke halaman web yang kemudian dijalankan oleh browser pengguna lain yang mengakses halaman tersebut, berbeda dengan SQL Injection yang menargetkan basis data server."
    },
    {
      "id": "kj-ut-37",
      "question": "Strategi pengamanan yang menempatkan beberapa kontrol keamanan secara berurutan sehingga bila satu lapisan gagal, lapisan lainnya masih memberikan perlindungan disebut...",
      "options": [
        "Access Control",
        "Perimeter Security",
        "Network Segmentation",
        "Defense in Depth"
      ],
      "correctIndex": 3,
      "explanation": "Defense in Depth adalah pendekatan berlapis yang tidak mengandalkan satu mekanisme keamanan saja, melainkan menumpuk berbagai kontrol agar kegagalan satu lapisan tidak langsung mengekspos aset yang dilindungi."
    },
    {
      "id": "kj-ut-38",
      "question": "Dokumen formal yang menetapkan aturan dan prosedur akses terhadap sumber daya sistem serta konsekuensi atas pelanggarannya dalam konteks arsitektur pengamanan sistem dikenal sebagai...",
      "options": [
        "Risk Treatment Plan",
        "Access Control List",
        "Statement of Applicability",
        "Security Policy"
      ],
      "correctIndex": 3,
      "explanation": "Security policy merupakan dokumen yang mendefinisikan ekspektasi organisasi tentang penggunaan sumber daya secara aman, hak akses pengguna, dan sanksi jika melanggar, menjadi fondasi dari seluruh arsitektur pengamanan sistem."
    },
    {
      "id": "kj-ut-39",
      "question": "Mekanisme yang membatasi akses ke sumber daya berdasarkan identitas pengguna dan hak istimewa yang diberikan mencakup dua konsep utama yaitu...",
      "options": [
        "Otentikasi dan otorisasi",
        "Enkripsi dan dekripsi",
        "Audit dan logging",
        "Backup dan recovery"
      ],
      "correctIndex": 0,
      "explanation": "Otentikasi memverifikasi identitas pengguna yang meminta akses, sedangkan otorisasi menentukan sumber daya apa saja yang boleh diakses oleh pengguna yang sudah terotentikasi tersebut berdasarkan hak istimewanya."
    },
    {
      "id": "kj-ut-40",
      "question": "Pembagian jaringan ke dalam segmen-segmen lebih kecil untuk meningkatkan keamanan dan membatasi dampak jika terjadi pelanggaran merupakan penerapan dari...",
      "options": [
        "Network Address Translation",
        "Stateful Inspection",
        "Endpoint Protection",
        "Network Segmentation"
      ],
      "correctIndex": 3,
      "explanation": "Network segmentation membatasi pergerakan lateral penyerang dalam jaringan, karena meskipun satu segmen berhasil diretas, segmen lainnya tetap terisolasi sehingga dampak pelanggaran tidak langsung menyebar ke seluruh jaringan."
    },
    {
      "id": "kj-ut-41",
      "question": "Perbedaan utama antara Defense in Depth dan Perimeter Security terletak pada...",
      "options": [
        "Asumsi tentang lokasi ancaman",
        "Jenis protokol yang digunakan",
        "Jumlah perangkat firewall yang dibutuhkan",
        "Kecepatan deteksi intrusi"
      ],
      "correctIndex": 0,
      "explanation": "Perimeter security mengasumsikan ancaman hanya berasal dari luar jaringan sehingga fokus pada pertahanan batas luar, sedangkan defense in depth mengakui bahwa ancaman bisa berasal dari dalam maupun luar sehingga memerlukan perlindungan berlapis di semua titik."
    },
    {
      "id": "kj-ut-42",
      "question": "Berikut ini yang bukan merupakan elemen dalam arsitektur pengamanan sistem adalah...",
      "options": [
        "Security Policy",
        "Access Control",
        "Risk Assessment",
        "Network Segmentation"
      ],
      "correctIndex": 2,
      "explanation": "Risk assessment adalah bagian dari proses manajemen risiko, bukan komponen arsitektur pengamanan sistem. Security policy, access control, dan network segmentation merupakan elemen-elemen yang membentuk arsitektur pengamanan."
    },
    {
      "id": "kj-ut-43",
      "question": "Proses mengurangi permukaan serangan pada sistem dengan menonaktifkan layanan yang tidak diperlukan, menambal kerentanan, dan menerapkan konfigurasi aman merupakan definisi dari...",
      "options": [
        "Hardening Sistem",
        "Patch Management",
        "Endpoint Protection",
        "Risk Treatment"
      ],
      "correctIndex": 0,
      "explanation": "Hardening sistem bertujuan memperkecil attack surface dengan menghilangkan layanan dan komponen yang tidak esensial, sehingga mengurangi jumlah titik masuk potensial yang dapat dieksploitasi penyerang."
    },
    {
      "id": "kj-ut-44",
      "question": "Praktik sistematis memperoleh, menguji, dan menginstal pembaruan perangkat lunak untuk memperbaiki kerentanan keamanan yang telah teridentifikasi disebut...",
      "options": [
        "System Hardening",
        "Configuration Management",
        "Patch Management",
        "Vulnerability Scanning"
      ],
      "correctIndex": 2,
      "explanation": "Patch management memastikan bahwa kerentanan yang sudah diketahui dan telah tersedia perbaikannya segera ditutup, berbeda dengan hardening yang bersifat konfigurasi preventif dan vulnerability scanning yang hanya mengidentifikasi tanpa memperbaiki."
    },
    {
      "id": "kj-ut-45",
      "question": "Seorang administrator sistem menemukan bahwa banyak layanan bawaan sistem operasi seperti telnet dan FTP masih aktif di server produksi. Tindakan pengamanan yang paling tepat untuk mengurangi permukaan serangan adalah...",
      "options": [
        "Menginstal antivirus terbaru",
        "Mengganti port default layanan",
        "Menonaktifkan layanan yang tidak diperlukan",
        "Memasang firewall di depan server"
      ],
      "correctIndex": 2,
      "explanation": "Menonaktifkan layanan yang tidak esensial merupakan bagian dari hardening sistem yang secara langsung mengurangi attack surface dengan menghilangkan titik masuk yang tidak digunakan, lebih efektif daripada sekadar memindahkan port."
    },
    {
      "id": "kj-ut-46",
      "question": "Solusi keamanan pada perangkat akhir yang menggabungkan antivirus, firewall berbasis host, dan pencegahan intrusi untuk melindungi endpoint secara terintegrasi disebut...",
      "options": [
        "Endpoint Protection",
        "Intrusion Detection System",
        "Network Firewall",
        "Unified Threat Management"
      ],
      "correctIndex": 0,
      "explanation": "Endpoint protection memberikan perlindungan langsung pada perangkat akhir seperti laptop dan desktop dengan memadukan beberapa fungsi keamanan, berbeda dengan network firewall yang melindungi di tingkat jaringan dan UTM yang biasanya merupakan appliance jaringan."
    },
    {
      "id": "kj-ut-47",
      "question": "Perbedaan utama antara host-based firewall dan network firewall adalah...",
      "options": [
        "Algoritma enkripsi yang didukung",
        "Cakupan dan titik penegakan kebijakan",
        "Jenis protokol yang dapat difilter",
        "Kemampuan mencatat log aktivitas"
      ],
      "correctIndex": 1,
      "explanation": "Host-based firewall beroperasi pada perangkat individual dan melindungi hanya host tempat ia berjalan, sedangkan network firewall ditempatkan di batas jaringan dan melindungi seluruh segmen jaringan yang berada di belakangnya."
    },
    {
      "id": "kj-ut-48",
      "question": "Berikut ini yang tidak termasuk dalam praktik pengamanan terhadap host dan perangkat jaringan adalah...",
      "options": [
        "Hardening sistem operasi",
        "Penetapan security policy",
        "Manajemen patch rutin",
        "Instalasi endpoint protection"
      ],
      "correctIndex": 1,
      "explanation": "Penetapan security policy merupakan bagian dari arsitektur pengamanan sistem di tingkat organisasi, bukan tindakan teknis langsung pada host. Hardening, patch management, dan endpoint protection adalah praktik teknis pengamanan host."
    },
    {
      "id": "kj-ut-49",
      "question": "Perangkat atau perangkat lunak yang memantau dan mengontrol lalu lintas jaringan masuk dan keluar berdasarkan aturan keamanan yang ditentukan merupakan definisi dari...",
      "options": [
        "Firewall",
        "Intrusion Prevention System",
        "Virtual Private Network",
        "Proxy Server"
      ],
      "correctIndex": 0,
      "explanation": "Firewall bertindak sebagai gerbang yang memeriksa setiap paket data yang melintas dan memutuskan apakah paket tersebut diizinkan atau diblokir berdasarkan seperangkat aturan yang telah dikonfigurasi."
    },
    {
      "id": "kj-ut-50",
      "question": "Metode firewall yang melacak status koneksi aktif dan membuat keputusan berdasarkan konteks sesi, bukan hanya aturan statis per paket, disebut...",
      "options": [
        "Packet Filtering",
        "Circuit-Level Gateway",
        "Proxy Filtering",
        "Stateful Inspection"
      ],
      "correctIndex": 3,
      "explanation": "Stateful inspection memelihara tabel status koneksi dan memahami bahwa paket yang datang merupakan bagian dari sesi yang sudah established, sehingga keputusan keamanan dibuat dengan mempertimbangkan konteks komunikasi secara keseluruhan."
    },
    {
      "id": "kj-ut-51",
      "question": "Teknik yang memetakan alamat IP privat ke satu atau beberapa alamat IP publik untuk menyembunyikan topologi internal dan menghemat alamat IP disebut...",
      "options": [
        "Subnet Masking",
        "Network Address Translation",
        "IP Forwarding",
        "Proxy Addressing"
      ],
      "correctIndex": 1,
      "explanation": "NAT menerjemahkan alamat IP privat yang tidak dapat dirutekan di internet menjadi alamat IP publik yang valid, sehingga perangkat internal tetap dapat berkomunikasi dengan jaringan luar tanpa mengekspos struktur alamat internal."
    },
    {
      "id": "kj-ut-52",
      "question": "Metode firewall yang memeriksa header setiap paket dan memutuskan meneruskan atau memblokir berdasarkan alamat IP sumber, tujuan, dan nomor port disebut...",
      "options": [
        "Application Gateway",
        "Stateful Inspection",
        "Proxy Firewall",
        "Packet Filtering"
      ],
      "correctIndex": 3,
      "explanation": "Packet filtering bekerja pada lapisan jaringan dengan memeriksa header setiap paket secara individual tanpa melacak status koneksi, berbeda dengan stateful inspection yang mempertimbangkan konteks sesi."
    },
    {
      "id": "kj-ut-53",
      "question": "Berikut ini yang bukan merupakan jenis Network Address Translation adalah...",
      "options": [
        "NAT Transparan",
        "NAT Dinamis",
        "NAT Overload",
        "NAT Statis"
      ],
      "correctIndex": 0,
      "explanation": "Tiga jenis NAT yang dikenal adalah static NAT, dynamic NAT, dan NAT overload (PAT). NAT transparan bukan merupakan klasifikasi standar dalam teknologi Network Address Translation."
    },
    {
      "id": "kj-ut-54",
      "question": "Seorang administrator jaringan mengkonfigurasi firewall agar hanya mengizinkan koneksi yang merupakan respons terhadap permintaan dari dalam jaringan, dan menolak koneksi baru yang datang dari luar secara tiba-tiba. Metode firewall yang digunakan adalah...",
      "options": [
        "Packet Filtering",
        "Circuit Gateway",
        "Stateful Inspection",
        "MAC Filtering"
      ],
      "correctIndex": 2,
      "explanation": "Stateful inspection melacak status setiap koneksi aktif sehingga mampu membedakan paket respons sah dari koneksi internal dengan paket permintaan baru dari luar yang mencurigakan."
    },
    {
      "id": "kj-ut-55",
      "question": "Subprotokol IPSec yang menyediakan integritas dan otentikasi sumber data tanpa memberikan kerahasiaan pada paket IP adalah...",
      "options": [
        "Encapsulating Security Payload",
        "Authentication Header",
        "Internet Key Exchange",
        "Security Association"
      ],
      "correctIndex": 1,
      "explanation": "Authentication Header (AH) memberikan layanan integritas dan otentikasi pada seluruh paket IP, tetapi tidak mengenkripsi payload sehingga tidak menyediakan kerahasiaan."
    },
    {
      "id": "kj-ut-56",
      "question": "Subprotokol IPSec yang mengenkripsi payload paket IP untuk menyediakan kerahasiaan sekaligus integritas dan otentikasi adalah...",
      "options": [
        "Authentication Header",
        "Encapsulating Security Payload",
        "Oakley Protocol",
        "ISAKMP"
      ],
      "correctIndex": 1,
      "explanation": "Encapsulating Security Payload (ESP) mengenkripsi payload paket IP dan secara opsional menyediakan integritas serta otentikasi, berbeda dengan AH yang hanya menyediakan integritas dan otentikasi tanpa enkripsi."
    },
    {
      "id": "kj-ut-57",
      "question": "Perbedaan utama antara IPSec Transport Mode dan Tunnel Mode terletak pada...",
      "options": [
        "algoritma enkripsi yang digunakan",
        "jenis kunci kriptografi yang dipakai",
        "protokol autentikasi yang diterapkan",
        "cakupan enkripsi terhadap paket IP"
      ],
      "correctIndex": 3,
      "explanation": "Pada transport mode hanya payload paket IP yang dienkripsi sedangkan header asli tetap dipertahankan, sementara pada tunnel mode seluruh paket IP asli dienkripsi dan dibungkus dalam header IP baru."
    },
    {
      "id": "kj-ut-58",
      "question": "Sebuah perusahaan multinasional ingin menghubungkan kantor cabang di tiga negara melalui internet dengan jaminan kerahasiaan data yang setara dengan jaringan privat fisik. Teknologi yang paling tepat diterapkan adalah...",
      "options": [
        "NAT Overload",
        "Virtual Private Network",
        "Packet Filtering",
        "Network Segmentation"
      ],
      "correctIndex": 1,
      "explanation": "VPN membangun koneksi terenkripsi melalui jaringan publik sehingga data yang melintas antar cabang tetap rahasia, seolah-olah terhubung melalui jaringan privat fisik."
    },
    {
      "id": "kj-ut-59",
      "question": "Rangkaian protokol yang menyediakan otentikasi, integritas, dan kerahasiaan pada lapisan IP melalui enkripsi dan autentikasi setiap paket dikenal sebagai...",
      "options": [
        "IPSec",
        "Secure Shell",
        "Transport Layer Security",
        "DNSSEC"
      ],
      "correctIndex": 0,
      "explanation": "IPSec beroperasi pada lapisan jaringan dan mengamankan setiap paket IP secara transparan, berbeda dengan TLS yang bekerja pada lapisan aplikasi dan SSH yang berfokus pada akses remote."
    },
    {
      "id": "kj-ut-60",
      "question": "Berikut ini yang bukan merupakan layanan keamanan yang disediakan oleh IPSec adalah...",
      "options": [
        "Otentikasi sumber data",
        "Integritas data",
        "Manajemen identitas pengguna",
        "Kerahasiaan data"
      ],
      "correctIndex": 2,
      "explanation": "IPSec menyediakan otentikasi sumber data, integritas, dan kerahasiaan melalui AH dan ESP. Manajemen identitas pengguna berada di luar lingkup layanan inti IPSec."
    },
    {
      "id": "kj-ut-61",
      "question": "Sistem pemantauan lalu lintas jaringan yang mendeteksi aktivitas berbahaya dan hanya menghasilkan peringatan tanpa dapat memblokir ancaman secara otomatis disebut...",
      "options": [
        "Intrusion Prevention System",
        "Application Firewall",
        "Intrusion Detection System",
        "Proxy Server"
      ],
      "correctIndex": 2,
      "explanation": "IDS berfungsi secara pasif mendeteksi dan memberi peringatan tentang aktivitas mencurigakan, sementara IPS berperan aktif dengan kemampuan memblokir ancaman yang terdeteksi secara real-time."
    },
    {
      "id": "kj-ut-62",
      "question": "Perbedaan utama antara Intrusion Detection System dan Intrusion Prevention System terletak pada...",
      "options": [
        "teknik deteksi yang digunakan",
        "protokol yang dimonitor",
        "lokasi penempatan dalam jaringan",
        "kemampuan merespons ancaman secara aktif"
      ],
      "correctIndex": 3,
      "explanation": "IDS hanya mendeteksi dan memberi peringatan tanpa mengintervensi lalu lintas, sedangkan IPS dapat secara aktif memblokir atau menghentikan ancaman yang terdeteksi sebelum mencapai target."
    },
    {
      "id": "kj-ut-63",
      "question": "Metode deteksi intrusi yang mengandalkan pola atau tanda tangan serangan yang telah diketahui sebelumnya merupakan karakteristik dari...",
      "options": [
        "Signature-based Detection",
        "Anomaly-based Detection",
        "Heuristic Detection",
        "Behavioral Detection"
      ],
      "correctIndex": 0,
      "explanation": "Signature-based detection mencocokkan aktivitas jaringan dengan database tanda tangan serangan yang telah teridentifikasi, sehingga efektif terhadap serangan yang sudah dikenal."
    },
    {
      "id": "kj-ut-64",
      "question": "Metode deteksi intrusi yang membandingkan aktivitas saat ini terhadap baseline perilaku normal untuk mendeteksi penyimpangan disebut...",
      "options": [
        "Anomaly-based Detection",
        "Pattern Matching",
        "Signature-based Detection",
        "Rule-based Filtering"
      ],
      "correctIndex": 0,
      "explanation": "Anomaly-based detection membangun profil perilaku normal dan memicu peringatan ketika terjadi penyimpangan signifikan, memungkinkan deteksi serangan yang belum memiliki tanda tangan."
    },
    {
      "id": "kj-ut-65",
      "question": "Seorang analis keamanan mengamati bahwa IDS di perusahaannya sering mengeluarkan false positive. Kelemahan ini paling erat terkait dengan metode deteksi...",
      "options": [
        "Signature-based Detection",
        "Stateful Matching",
        "Protocol Analysis",
        "Anomaly-based Detection"
      ],
      "correctIndex": 3,
      "explanation": "Anomaly-based detection rentan menghasilkan false positive karena aktivitas sah yang tidak biasa namun bukan serangan dapat dianggap sebagai anomali dan memicu peringatan yang keliru."
    },
    {
      "id": "kj-ut-66",
      "question": "Sistem deteksi dan pencegahan intrusi berbasis jaringan sumber terbuka yang melakukan analisis trafik real-time dan logging paket dikenal dengan nama...",
      "options": [
        "Snort",
        "Wireshark",
        "Nmap",
        "Metasploit"
      ],
      "correctIndex": 0,
      "explanation": "Snort adalah IDS/IPS open-source yang mampu menganalisis lalu lintas jaringan secara real-time, mencatat paket, dan mendeteksi intrusi berdasarkan aturan yang dikonfigurasi."
    },
    {
      "id": "kj-ut-67",
      "question": "Seorang administrator keamanan ingin mengkonfigurasi Snort agar hanya mencatat semua paket yang melintas ke dalam file log tanpa melakukan analisis atau memberi peringatan. Mode operasional Snort yang tepat adalah...",
      "options": [
        "Sniffer",
        "Packet Logger",
        "Network Intrusion Detection",
        "Inline Prevention"
      ],
      "correctIndex": 1,
      "explanation": "Dalam mode packet logger, Snort mencatat seluruh paket ke disk tanpa melakukan analisis deteksi atau menghasilkan peringatan. Mode sniffer hanya menampilkan paket, sedangkan mode NIDS melakukan deteksi dan peringatan."
    },
    {
      "id": "kj-ut-68",
      "question": "Aturan berbasis teks pada Snort yang mendefinisikan kriteria pencocokan paket termasuk header protokol, konten payload, dan tindakan yang akan diambil merupakan pengertian dari...",
      "options": [
        "Snort Configuration",
        "Snort Signatures",
        "Snort Rules",
        "Snort Plugins"
      ],
      "correctIndex": 2,
      "explanation": "Snort rules adalah definisi aturan tertulis yang menentukan bagaimana Snort mencocokkan paket jaringan berdasarkan kriteria tertentu dan tindakan apa yang diambil ketika kecocokan terjadi."
    },
    {
      "id": "kj-ut-69",
      "question": "Komponen dalam aturan Snort yang menentukan respons sistem ketika pola cocok terdeteksi, seperti &#039;alert&#039;, &#039;log&#039;, atau &#039;drop&#039;, disebut sebagai...",
      "options": [
        "Rule Header",
        "Rule Option",
        "Payload Pattern",
        "Action Field"
      ],
      "correctIndex": 3,
      "explanation": "Action Field adalah komponen pertama dalam struktur aturan Snort yang menentukan tindakan yang akan diambil (misalnya alert, log, pass, drop) ketika paket memenuhi kriteria yang ditentukan dalam aturan tersebut."
    },
    {
      "id": "kj-ut-70",
      "question": "Seorang administrator ingin mengkonfigurasi Snort agar memblokir otomatis paket dari alamat IP yang terdeteksi melakukan pemindaian port berulang. Mode operasi yang memungkinkan Snort melakukan tindakan ini adalah...",
      "options": [
        "Inline Mode",
        "Packet Logger Mode",
        "Sniffer Mode",
        "Promiscuous Mode"
      ],
      "correctIndex": 0,
      "explanation": "Inline Mode menempatkan Snort secara langsung di jalur lalu lintas jaringan sehingga paket harus melewati Snort terlebih dahulu, memungkinkannya untuk menjatuhkan (drop) atau memblokir paket secara real-time — inilah fungsi pencegahan intrusi (IPS)."
    },
    {
      "id": "kj-ut-71",
      "question": "Jenis algoritma kriptografi yang memproses data secara bit per bit atau byte per byte secara berkelanjutan dan cocok untuk komunikasi real-time adalah...",
      "options": [
        "Block Cipher",
        "Stream Cipher",
        "Message Digest",
        "Hybrid Cipher"
      ],
      "correctIndex": 1,
      "explanation": "Stream cipher mengenkripsi data secara aliran kontinu, bit per bit atau byte per byte, tanpa menunggu blok penuh terisi. Karakteristik ini menjadikannya ideal untuk komunikasi real-time seperti suara atau video streaming."
    },
    {
      "id": "kj-ut-72",
      "question": "Berikut ini yang bukan merupakan karakteristik dari Advanced Encryption Standard (AES) adalah...",
      "options": [
        "Mengandalkan struktur jaringan Feistel",
        "Mendukung kunci 128, 192, atau 256-bit",
        "Menggunakan ukuran blok 128-bit",
        "Menggunakan substitusi dan permutasi dalam proses enkripsi"
      ],
      "correctIndex": 0,
      "explanation": "AES menggunakan struktur Substitution-Permutation Network (SPN), bukan jaringan Feistel. Jaringan Feistel merupakan karakteristik dari DES. AES dirancang dengan pendekatan SPN yang berbeda secara fundamental."
    },
    {
      "id": "kj-ut-73",
      "question": "Algoritma enkripsi simetris usang dengan ukuran kunci 56-bit yang kini dianggap tidak aman dan telah digantikan oleh AES dikenal dengan nama...",
      "options": [
        "Triple DES",
        "RC6",
        "Blowfish",
        "Data Encryption Standard"
      ],
      "correctIndex": 3,
      "explanation": "Data Encryption Standard (DES) adalah standar enkripsi simetris yang ditetapkan pada tahun 1977 dengan ukuran kunci hanya 56-bit. Ukuran kunci yang terlalu pendek membuatnya rentan terhadap serangan brute-force dan telah resmi digantikan oleh AES."
    },
    {
      "id": "kj-ut-74",
      "question": "Dalam kriptografi simetris, metode enkripsi yang memproses data dalam kelompok berukuran tetap secara independen dan memerlukan padding jika data tidak memenuhi ukuran blok disebut...",
      "options": [
        "Stream Cipher",
        "One-Time Pad",
        "Block Cipher",
        "Hash Function"
      ],
      "correctIndex": 2,
      "explanation": "Block cipher membagi plaintext menjadi blok-blok berukuran tetap (misalnya 64-bit atau 128-bit) dan mengenkripsi setiap blok secara independen. Jika data tidak kelipatan ukuran blok, diperlukan mekanisme padding untuk melengkapinya."
    },
    {
      "id": "kj-ut-75",
      "question": "Kelemahan utama kriptografi simetris yang mendorong pengembangan kriptografi asimetris terletak pada...",
      "options": [
        "Kecepatan enkripsi yang terlalu rendah",
        "Ketidakmampuan mengenkripsi data berukuran besar",
        "Kebutuhan distribusi kunci yang aman antar pihak",
        "Ukuran ciphertext yang selalu lebih besar dari plaintext"
      ],
      "correctIndex": 2,
      "explanation": "Pada kriptografi simetris, pengirim dan penerima harus berbagi kunci yang sama. Tantangan distribusi kunci secara aman melalui saluran tidak aman menjadi masalah utama, dan inilah yang diatasi oleh kriptografi asimetris dengan menggunakan pasangan kunci publik-privat."
    },
    {
      "id": "kj-ut-76",
      "question": "Protokol pertukaran kunci yang memungkinkan dua pihak membangun kunci rahasia bersama melalui saluran komunikasi yang tidak aman, tanpa perlu bertemu sebelumnya untuk bertukar kunci, disebut...",
      "options": [
        "RSA Key Exchange",
        "Elliptic Curve Cryptography",
        "Digital Signature Algorithm",
        "Diffie-Hellman"
      ],
      "correctIndex": 3,
      "explanation": "Diffie-Hellman adalah protokol pertukaran kunci yang memungkinkan dua pihak menghasilkan rahasia bersama meskipun seluruh komunikasi mereka terjadi di saluran publik. Keamanannya didasarkan pada kesulitan komputasi masalah logaritma diskrit."
    },
    {
      "id": "kj-ut-77",
      "question": "Mekanisme kriptografis yang berfungsi memverifikasi bahwa dokumen elektronik tidak mengalami perubahan sejak ditandatangani serta mengautentikasi identitas pengirimnya merupakan fungsi dari...",
      "options": [
        "Enkripsi Simetris",
        "Tanda Tangan Digital",
        "Fungsi Hash Satu Arah",
        "Sertifikat SSL"
      ],
      "correctIndex": 1,
      "explanation": "Tanda tangan digital menggunakan kunci privat pengirim untuk menandatangani hash dokumen, sehingga penerima dapat memverifikasi integritas dokumen (apakah berubah) dan keaslian pengirim menggunakan kunci publik pengirim."
    },
    {
      "id": "kj-ut-78",
      "question": "Algoritma kriptografi asimetris yang keamanannya didasarkan pada kesulitan matematis memfaktorkan hasil kali dua bilangan prima berukuran besar adalah...",
      "options": [
        "Diffie-Hellman",
        "ElGamal",
        "RSA",
        "Digital Signature Standard"
      ],
      "correctIndex": 2,
      "explanation": "RSA (Rivest-Shamir-Adleman) mendasarkan keamanannya pada masalah faktorisasi bilangan bulat besar menjadi faktor-faktor primanya. Semakin besar bilangan prima yang digunakan, semakin sulit RSA dipecahkan secara komputasional."
    },
    {
      "id": "kj-ut-79",
      "question": "Kerangka kerja yang mengelola siklus hidup sertifikat digital mulai dari penerbitan, distribusi, pencabutan, hingga verifikasi dalam infrastruktur kriptografi asimetris disebut...",
      "options": [
        "Public Key Infrastructure",
        "Registration Authority",
        "Certificate Authority",
        "Secure Sockets Layer"
      ],
      "correctIndex": 0,
      "explanation": "Public Key Infrastructure (PKI) adalah kerangka menyeluruh yang mencakup kebijakan, prosedur, perangkat keras, perangkat lunak, dan otoritas sertifikasi (CA) untuk mengelola sertifikat digital dan pasangan kunci publik-privat dalam suatu organisasi."
    },
    {
      "id": "kj-ut-80",
      "question": "Berikut ini yang bukan merupakan karakteristik dari kriptografi asimetris adalah...",
      "options": [
        "Menggunakan sepasang kunci yang terkait secara matematis",
        "Lebih cepat dibandingkan kriptografi simetris untuk data besar",
        "Kunci publik dapat disebarluaskan secara bebas",
        "Dasar dari mekanisme tanda tangan digital"
      ],
      "correctIndex": 1,
      "explanation": "Kriptografi asimetris justru jauh lebih lambat dibandingkan kriptografi simetris, terutama untuk data berukuran besar. Inilah alasan mengapa sistem hibrida umum digunakan: kriptografi asimetris untuk pertukaran kunci, lalu kriptografi simetris untuk enkripsi data."
    },
    {
      "id": "kj-ut-81",
      "question": "Protokol keamanan nirkabel generasi pertama yang menggunakan enkripsi RC4 dengan kunci statis dan kini dianggap sangat rentan terhadap penyadapan adalah...",
      "options": [
        "WPA",
        "WPA2",
        "WPA3",
        "WEP"
      ],
      "correctIndex": 3,
      "explanation": "Wired Equivalent Privacy (WEP) adalah protokol keamanan nirkabel paling awal dalam standar 802.11. Kunci statis dan implementasi RC4 yang lemah membuatnya dapat dipecahkan dalam hitungan menit dengan alat yang tersedia secara publik."
    },
    {
      "id": "kj-ut-82",
      "question": "Standar keamanan Wi-Fi generasi terbaru yang menggunakan Simultaneous Authentication of Equals (SAE) untuk menggantikan Pre-Shared Key dan memberikan ketahanan terhadap serangan brute-force offline adalah...",
      "options": [
        "WPA3",
        "WPA2-CCMP",
        "WPA-Enterprise",
        "WPA-TKIP"
      ],
      "correctIndex": 0,
      "explanation": "WPA3 memperkenalkan SAE sebagai pengganti mekanisme 4-way handshake pada WPA2. SAE mencegah serangan brute-force offline karena setiap percobaan autentikasi memerlukan interaksi aktif dengan titik akses, sehingga penyerang tidak dapat menangkap hash dan membongkarnya secara offline."
    },
    {
      "id": "kj-ut-83",
      "question": "Seorang administrator jaringan menyembunyikan Service Set Identifier (SSID) dari siaran beacon sehingga pengguna biasa tidak dapat melihat nama jaringan dalam daftar Wi-Fi yang tersedia. Praktik pengamanan dasar ini dikenal sebagai...",
      "options": [
        "MAC Filtering",
        "Port Stealth",
        "SSID Cloaking",
        "Network Honeypot"
      ],
      "correctIndex": 2,
      "explanation": "SSID cloaking atau hiding adalah praktik menonaktifkan siaran beacon yang mengandung nama jaringan. Meskipun memberikan lapisan keamanan dasar dengan mengurangi visibilitas, praktik ini bukanlah mekanisme keamanan yang kuat karena SSID masih dapat ditemukan melalui packet sniffing."
    },
    {
      "id": "kj-ut-84",
      "question": "Perbedaan utama antara TKIP yang digunakan pada WPA dan AES-CCMP yang digunakan pada WPA2 terletak pada...",
      "options": [
        "Panjang kunci enkripsi yang dihasilkan",
        "Algoritma enkripsi dan integritas yang mendasarinya",
        "Jumlah perangkat yang dapat terhubung",
        "Frekuensi penggantian kunci sesi"
      ],
      "correctIndex": 1,
      "explanation": "TKIP (Temporal Key Integrity Protocol) masih menggunakan RC4 sebagai stream cipher seperti WEP namun dengan kunci per-paket dinamis, sedangkan AES-CCMP menggunakan algoritma block cipher AES yang jauh lebih kuat secara kriptografis beserta mekanisme integritas yang lebih baik."
    },
    {
      "id": "kj-ut-85",
      "question": "Protokol keamanan nirkabel yang memperkenalkan Temporal Key Integrity Protocol (TKIP) sebagai pengganti enkripsi RC4 dengan kunci statis adalah...",
      "options": [
        "Wired Equivalent Privacy (WEP)",
        "Wi-Fi Protected Access (WPA)",
        "WPA2",
        "WPA3"
      ],
      "correctIndex": 1,
      "explanation": "WPA dirancang sebagai pengganti WEP dengan memperkenalkan TKIP yang menghasilkan kunci enkripsi dinamis per paket, mengatasi kelemahan utama WEP yang menggunakan kunci statis."
    },
    {
      "id": "kj-ut-86",
      "question": "Protokol kriptografis yang menjadi penerus SSL dan menyediakan komunikasi aman pada lapisan aplikasi dengan memanfaatkan enkripsi serta sertifikat digital disebut...",
      "options": [
        "Transport Layer Security (TLS)",
        "Secure Shell (SSH)",
        "HTTPS",
        "DNSSEC"
      ],
      "correctIndex": 0,
      "explanation": "TLS adalah penerus langsung SSL yang beroperasi di atas TCP untuk mengamankan komunikasi aplikasi seperti web, email, dan VoIP melalui enkripsi serta autentikasi berbasis sertifikat."
    },
    {
      "id": "kj-ut-87",
      "question": "Seorang administrator sistem memerlukan akses remote ke server Linux yang aman dan terenkripsi, serta ingin melakukan tunneling untuk layanan database internal. Protokol yang paling tepat digunakan adalah...",
      "options": [
        "HTTPS",
        "DNSSEC",
        "Transport Layer Security (TLS)",
        "Secure Shell (SSH)"
      ],
      "correctIndex": 3,
      "explanation": "SSH menyediakan akses remote terenkripsi ke sistem dan mendukung port forwarding untuk tunneling layanan lain secara aman, berbeda dengan TLS yang fokus pada pengamanan komunikasi aplikasi, atau HTTPS yang spesifik untuk web."
    },
    {
      "id": "kj-ut-88",
      "question": "Protokol HTTP yang berjalan di atas TLS untuk memberikan enkripsi end-to-end dan memverifikasi identitas server pada komunikasi web dikenal sebagai...",
      "options": [
        "DNSSEC",
        "SSH",
        "HTTPS",
        "IPSEC"
      ],
      "correctIndex": 2,
      "explanation": "HTTPS adalah HTTP yang dilapiskan di atas TLS, menyediakan enkripsi data yang dikirim antara browser dan server web serta autentikasi server melalui sertifikat digital."
    },
    {
      "id": "kj-ut-89",
      "question": "Berikut ini yang bukan merupakan karakteristik Secure Shell (SSH) adalah...",
      "options": [
        "Menyediakan akses remote terenkripsi ke sistem",
        "Mendukung tunneling aman untuk layanan jaringan lain",
        "Menggunakan sertifikat digital untuk memverifikasi identitas server web",
        "Menggantikan protokol tidak aman seperti telnet"
      ],
      "correctIndex": 2,
      "explanation": "Penggunaan sertifikat digital untuk verifikasi identitas server web merupakan karakteristik TLS/HTTPS, bukan SSH. SSH menggunakan kunci kriptografis untuk autentikasi host, bukan sertifikat X.509 untuk web."
    },
    {
      "id": "kj-ut-90",
      "question": "Ekstensi keamanan DNS yang menggunakan tanda tangan digital kriptografis untuk memverifikasi keaslian dan integritas respons DNS adalah...",
      "options": [
        "DNSSEC",
        "HTTPS",
        "TLS",
        "SSH"
      ],
      "correctIndex": 0,
      "explanation": "DNSSEC menambahkan tanda tangan digital pada data DNS sehingga resolver dapat memvalidasi bahwa respons berasal dari sumber otoritatif dan tidak diubah selama transit, mencegah serangan spoofing DNS."
    },
    {
      "id": "kj-ut-91",
      "question": "Proses sistematis mengidentifikasi, menilai, dan memprioritaskan risiko yang diikuti oleh upaya terkoordinasi untuk meminimalkan dampaknya terhadap organisasi merupakan definisi dari...",
      "options": [
        "Risk Assessment",
        "Risk Treatment",
        "Impact Analysis",
        "Manajemen Risiko"
      ],
      "correctIndex": 3,
      "explanation": "Manajemen risiko mencakup keseluruhan siklus mulai dari identifikasi, penilaian, prioritisasi, hingga penanganan risiko secara terkoordinasi. Risk assessment dan risk treatment adalah bagian dari proses manajemen risiko yang lebih luas."
    },
    {
      "id": "kj-ut-92",
      "question": "Penilaian menyeluruh terhadap aset, ancaman, kerentanan, dan dampak potensial untuk menentukan tingkat risiko keamanan informasi termasuk dalam tahapan...",
      "options": [
        "Risk Assessment",
        "Risk Treatment",
        "Impact Analysis",
        "Risk Monitoring"
      ],
      "correctIndex": 0,
      "explanation": "Risk assessment adalah proses mengidentifikasi aset, ancaman, dan kerentanan, lalu mengevaluasi dampak potensial untuk mengukur level risiko yang dihadapi organisasi."
    },
    {
      "id": "kj-ut-93",
      "question": "Setelah melakukan penilaian risiko, sebuah organisasi memutuskan untuk membeli polis asuransi siber guna menanggung potensi kerugian finansial dari insiden keamanan. Keputusan ini termasuk dalam strategi...",
      "options": [
        "Risk Acceptance",
        "Risk Mitigation",
        "Risk Transfer",
        "Risk Avoidance"
      ],
      "correctIndex": 2,
      "explanation": "Risk transfer adalah strategi mengalihkan dampak finansial risiko kepada pihak ketiga, misalnya melalui asuransi. Risk mitigation mengurangi probabilitas/dampak, risk avoidance menghindari aktivitas berisiko, dan risk acceptance menerima risikonya."
    },
    {
      "id": "kj-ut-94",
      "question": "Evaluasi konsekuensi potensial pada operasi bisnis, aset, dan individu jika terjadi gangguan atau bencana terhadap layanan teknologi informasi disebut...",
      "options": [
        "Risk Assessment",
        "Risk Treatment",
        "Business Continuity",
        "Impact Analysis"
      ],
      "correctIndex": 3,
      "explanation": "Impact analysis secara spesifik menilai dampak atau konsekuensi gangguan terhadap operasi bisnis, aset, dan individu. Ini menjadi dasar penentuan prioritas pemulihan dan strategi keberlanjutan bisnis."
    },
    {
      "id": "kj-ut-95",
      "question": "Berikut ini yang bukan merupakan tahapan dalam proses manajemen risiko teknologi informasi adalah...",
      "options": [
        "Risk Assessment",
        "Risk Treatment",
        "Intrusion Detection",
        "Risk Monitoring"
      ],
      "correctIndex": 2,
      "explanation": "Intrusion detection adalah aktivitas teknis pengamanan jaringan, bukan bagian dari kerangka proses manajemen risiko TI. Manajemen risiko mencakup asesmen, penanganan, pemantauan, dan komunikasi risiko."
    },
    {
      "id": "kj-ut-96",
      "question": "Kerangka kerja kebijakan dan prosedur sistematis yang mengelola risiko keamanan informasi organisasi secara menyeluruh dan berkelanjutan dikenal sebagai...",
      "options": [
        "IT Governance Framework",
        "Information Security Management System (ISMS)",
        "Plan-Do-Check-Act Cycle",
        "Statement of Applicability"
      ],
      "correctIndex": 1,
      "explanation": "ISMS adalah kerangka sistematis yang mencakup kebijakan, prosedur, dan kontrol untuk mengelola risiko keamanan informasi secara holistik, bukan sekadar tata kelola TI umum atau dokumen tunggal."
    },
    {
      "id": "kj-ut-97",
      "question": "Standar internasional yang menetapkan persyaratan untuk membangun, menerapkan, memelihara, dan meningkatkan sistem manajemen keamanan informasi adalah...",
      "options": [
        "ISO/IEC 27002",
        "ISO/IEC 27001",
        "ISO 9001",
        "ISO 31000"
      ],
      "correctIndex": 1,
      "explanation": "ISO/IEC 27001 secara spesifik menetapkan persyaratan untuk ISMS, termasuk konteks organisasi, kepemimpinan, perencanaan, dukungan, operasi, evaluasi kinerja, dan peningkatan. ISO 27002 berisi panduan kontrol, bukan persyaratan sistem manajemen."
    },
    {
      "id": "kj-ut-98",
      "question": "Siklus perbaikan berkelanjutan yang mendasari ISO 27001 dalam mengelola dan meningkatkan sistem manajemen keamanan informasi adalah...",
      "options": [
        "Risk Assessment Cycle",
        "Security Development Lifecycle",
        "Plan-Do-Check-Act (PDCA)",
        "Continuous Monitoring Cycle"
      ],
      "correctIndex": 2,
      "explanation": "Plan-Do-Check-Act (PDCA) merupakan siklus perbaikan berkelanjutan yang menjadi dasar penerapan sistem manajemen keamanan informasi sesuai standar ISO 27001."
    },
    {
      "id": "kj-ut-99",
      "question": "Dokumen wajib dalam ISO 27001 yang mendaftar kontrol keamanan yang diterapkan organisasi beserta justifikasi pemilihan atau pengecualian setiap kontrol disebut...",
      "options": [
        "Risk Register",
        "Security Policy",
        "Incident Response Plan",
        "Statement of Applicability (SoA)"
      ],
      "correctIndex": 3,
      "explanation": "Statement of Applicability adalah dokumen spesifik ISO 27001 yang mencantumkan seluruh kontrol dari Annex A beserta status penerapannya dan alasan inklusi atau eksklusi, menjadi bukti kepatuhan terhadap standar."
    },
    {
      "id": "kj-ut-100",
      "question": "Perbedaan mendasar antara Information Security Management System (ISMS) dan IT Governance terletak pada...",
      "options": [
        "ISMS hanya mencakup keamanan fisik, sedangkan IT Governance mencakup keamanan logis",
        "ISMS fokus mengelola risiko keamanan informasi, sedangkan IT Governance fokus pada keselarasan TI dengan tujuan bisnis",
        "ISMS adalah standar teknis, sedangkan IT Governance adalah kerangka hukum",
        "ISMS wajib untuk organisasi publik, sedangkan IT Governance wajib untuk swasta"
      ],
      "correctIndex": 1,
      "explanation": "ISMS secara spesifik menangani pengelolaan risiko keamanan informasi secara sistematis, sedangkan IT Governance memiliki cakupan lebih luas yaitu memastikan TI mendukung dan selaras dengan strategi dan tujuan bisnis organisasi."
    }
  ]
};
