window.COURSE_STDA4101 = {
  id: "stda4101",
  code: "STDA4101",
  name: "Pengantar Sains Data",
  type: "essay",
  typeLabel: "Esai",
  durationMinutes: 90,
  description:
    "Membahas siklus hidup sains data (CRISP-DM), jenis & sumber data, eksplorasi data (EDA), statistika deskriptif & inferensial, visualisasi, machine learning, Python/R, dan Big Data.",
  questions: [
    {
      id: "sd-1",
      question: "Jelaskan 6 tahapan metodologi CRISP-DM secara berurutan beserta tujuan singkat masing-masing tahap!",
      keywords: ["business understanding", "data understanding", "data preparation", "modeling", "evaluation", "deployment"],
      minKeywords: 4,
      sampleAnswer: "1) Business Understanding: merumuskan masalah dan tujuan bisnis. 2) Data Understanding: mengumpulkan dan mengeksplorasi data awal. 3) Data Preparation: membersihkan, mentransformasi, dan menyiapkan dataset. 4) Modeling: membangun dan melatih model analitik/machine learning. 5) Evaluation: menilai performa model terhadap target bisnis. 6) Deployment: menerapkan model ke lingkungan produksi.",
      explanation: "Kunci penilaian mencakup penyebutan keenam fase CRISP-DM secara logis."
    },
    {
      id: "sd-2",
      question: "Apa perbedaan mendasar antara data terstruktur dan data tidak terstruktur? Berikan masing-masing 2 contohnya!",
      keywords: ["tabel", "skema", "baris", "kolom", "teks", "gambar", "audio", "video", "sql"],
      minKeywords: 3,
      sampleAnswer: "Data terstruktur memiliki skema tetap dalam bentuk tabel (baris dan kolom) sehingga mudah diolah dengan SQL, contohnya data transaksi penjualan dan data kepegawaian. Data tidak terstruktur tidak memiliki skema tabel baku, contohnya teks komentar media sosial, gambar citra, rekaman audio, dan video.",
      explanation: "Menjelaskan adanya skema/tabel vs tanpa skema baku serta contoh konkret."
    },
    {
      id: "sd-3",
      question: "Mengapa tahap Data Cleaning / Data Preparation memakan waktu terbesar dalam proyek Sains Data? Sebutkan minimal 3 masalah kualitas data!",
      keywords: ["missing", "duplikat", "outlier", "inkonsisten", "noise", "kotor", "kualitas"],
      minKeywords: 3,
      sampleAnswer: "Karena prinsip garbage in, garbage out: kualitas model sangat ditentukan oleh kualitas data. Data dunia nyata sering kotor dan berasal dari banyak sumber. Masalah yang ditangani antara lain missing values, data duplikat, outlier ekstrem, format yang inkonsisten, dan noise.",
      explanation: "Menjelaskan dampak kualitas data terhadap model serta minimal 3 masalah data."
    },
    {
      id: "sd-4",
      question: "Jelaskan perbedaan Supervised Learning dan Unsupervised Learning beserta contoh kasusnya!",
      keywords: ["label", "target", "klasifikasi", "regresi", "clustering", "klaster", "tanpa label"],
      minKeywords: 3,
      sampleAnswer: "Supervised Learning dilatih menggunakan data berlabel untuk memprediksi target, contohnya klasifikasi spam dan regresi prediksi harga rumah. Unsupervised Learning bekerja pada data tanpa label untuk menemukan pola tersembunyi, contohnya segmentasi pelanggan dengan clustering.",
      explanation: "Menekankan keberadaan label/target serta contoh tugas masing-masing."
    },
    {
      id: "sd-5",
      question: "Jelaskan konsep 3V pada Big Data (Volume, Velocity, Variety) dan mengapa basis data relasional tradisional kewalahan menanganinya!",
      keywords: ["volume", "velocity", "variety", "kecepatan", "ukuran", "ragam", "terdistribusi"],
      minKeywords: 3,
      sampleAnswer: "Volume adalah ukuran data yang sangat besar; Velocity adalah kecepatan tinggi pembentukan dan pemrosesan data; Variety adalah keragaman format data (terstruktur hingga tidak terstruktur). Basis data relasional tradisional terbatas pada skala vertikal dan skema kaku sehingga perlu sistem terdistribusi seperti Hadoop atau Spark.",
      explanation: "Mendefinisikan Volume, Velocity, Variety dan keterbatasan RDBMS tradisional."
    },
    {
      id: "sd-6",
      question: "Apa tujuan Exploratory Data Analysis (EDA)? Sebutkan teknik statistik dan visualisasi yang sering digunakan!",
      keywords: ["distribusi", "korelasi", "pola", "histogram", "boxplot", "scatter", "mean", "median"],
      minKeywords: 3,
      sampleAnswer: "EDA bertujuan memahami karakteristik data, mendeteksi anomali/outlier, dan melihat hubungan antarvariabel sebelum pemodelan. Tekniknya meliputi statistik deskriptif (mean, median, standar deviasi, korelasi) serta visualisasi seperti histogram, boxplot, dan scatter plot.",
      explanation: "Menjelaskan fungsi EDA serta contoh statistik deskriptif dan grafik."
    },
    {
      id: "sd-7",
      question: "Jelaskan apa yang dimaksud dengan Overfitting dan sebutkan 2 cara mengatasinya!",
      keywords: ["training", "testing", "generalisasi", "cross-validation", "regularisasi", "noise", "latih"],
      minKeywords: 3,
      sampleAnswer: "Overfitting terjadi ketika model terlalu menghafal detail dan noise data latih sehingga akurat di data training tetapi buruk pada data uji/baru. Cara mengatasinya: menggunakan cross-validation, menerapkan regularisasi (L1/L2), menambah data latih, atau menyederhanakan model.",
      explanation: "Menjelaskan kesenjangan performa train vs test dan minimal 2 teknik mitigasi."
    },
    {
      id: "sd-8",
      question: "Mengapa metrik Accuracy saja dapat menyesatkan pada imbalanced dataset? Sebutkan metrik alternatif yang lebih tepat!",
      keywords: ["imbalanced", "mayoritas", "minoritas", "precision", "recall", "f1", "roc"],
      minKeywords: 3,
      sampleAnswer: "Pada dataset tidak seimbang (misal 99% normal vs 1% fraud), model yang selalu menebak kelas mayoritas tetap mencapai akurasi 99% padahal gagal mendeteksi kelas minoritas. Metrik alternatif yang lebih tepat adalah Precision, Recall, F1-Score, dan AUC-ROC.",
      explanation: "Menjelaskan ilusi akurasi pada kelas mayoritas dan menyebut Precision/Recall/F1."
    },
    {
      id: "sd-9",
      question: "Jelaskan perbedaan antara data semi-terstruktur dan data tidak terstruktur beserta contoh format filenya!",
      keywords: ["tag", "hierarki", "json", "xml", "skema", "teks", "gambar"],
      minKeywords: 3,
      sampleAnswer: "Data semi-terstruktur tidak berbentuk tabel kaku, tetapi memiliki penanda (tag) atau struktur hierarki yang memisahkan elemen data, seperti file JSON, XML, dan YAML. Data tidak terstruktur sama sekali tidak memiliki penanda skema internal seperti file gambar JPEG, video MP4, atau teks bebas.",
      explanation: "Membedakan keberadaan tag/metadata (JSON/XML) vs tanpa skema."
    },
    {
      id: "sd-10",
      question: "Apa perbedaan utama antara peran Data Scientist, Data Analyst, dan Data Engineer?",
      keywords: ["pipeline", "infrastruktur", "visualisasi", "laporan", "model", "prediksi", "machine learning"],
      minKeywords: 3,
      sampleAnswer: "Data Engineer membangun dan memelihara infrastruktur serta pipeline pengumpulan/penyimpanan data (ETL). Data Analyst menganalisis data historis untuk menghasilkan laporan dan insight bisnis melalui dashboard/visualisasi. Data Scientist membangun model prediktif, statistik lanjut, dan machine learning.",
      explanation: "Menjelaskan fokus masing-masing peran secara jelas."
    },
    {
      id: "sd-11",
      question: "Jelaskan perbedaan skala pengukuran data Nominal, Ordinal, Interval, dan Rasio beserta contohnya!",
      keywords: ["nominal", "ordinal", "interval", "rasio", "urut", "nol mutlak", "kategori"],
      minKeywords: 4,
      sampleAnswer: "Nominal adalah kategori tanpa urutan (contoh: warna, jenis kelamin). Ordinal adalah kategori berurutan tetapi jaraknya tidak sama (contoh: tingkat kepuasan). Interval memiliki jarak seragam namun tanpa nol mutlak (contoh: suhu Celcius). Rasio memiliki jarak seragam dan nol mutlak (contoh: berat badan, pendapatan).",
      explanation: "Menjelaskan keempat skala pengukuran beserta perbedaan urutan dan nol mutlak."
    },
    {
      id: "sd-12",
      question: "Kapan sebaiknya kita menggunakan Median dibandingkan Mean untuk menggambarkan pemusatan data? Berikan alasannya!",
      keywords: ["outlier", "pencilan", "skew", "miring", "ekstrem", "rata-rata"],
      minKeywords: 2,
      sampleAnswer: "Median lebih tepat digunakan ketika data memiliki outlier (pencilan) ekstrem atau distribusinya miring (skewed), misalnya data pendapatan penduduk. Mean sangat sensitif terhadap nilai ekstrem sehingga dapat bergeser jauh dari nilai mayoritas, sedangkan median tetap stabil di titik tengah.",
      explanation: "Menjelaskan sensitivitas mean terhadap outlier/skewness."
    },
    {
      id: "sd-13",
      question: "Jelaskan 3 metode umum untuk menangani nilai yang hilang (missing values) pada dataset tabular!",
      keywords: ["hapus", "drop", "imputasi", "mean", "median", "modus", "prediksi"],
      minKeywords: 3,
      sampleAnswer: "Tiga metode umum menangani missing values: (1) Menghapus baris atau kolom (listwise/column deletion) jika jumlahnya sangat sedikit atau kolom hampir kosong; (2) Imputasi statistik sederhana menggunakan mean, median (numerik), atau modus (kategorikal); (3) Imputasi berbasis model seperti KNN Imputer atau regresi.",
      explanation: "Menyebutkan penghapusan data dan teknik imputasi."
    },
    {
      id: "sd-14",
      question: "Apa yang dimaksud dengan Outlier (pencilan) dan bagaimana cara mendeteksinya menggunakan metode IQR (Interquartile Range)?",
      keywords: ["q1", "q3", "iqr", "kuartil", "1.5", "ekstrem", "boxplot"],
      minKeywords: 3,
      sampleAnswer: "Outlier adalah pengamatan yang nilainya menyimpang sangat jauh dari mayoritas data. Dengan metode IQR (IQR = Q3 - Q1), sebuah titik dianggap outlier apabila nilainya lebih kecil dari Q1 - 1.5 × IQR atau lebih besar dari Q3 + 1.5 × IQR, yang sering divisualisasikan pada boxplot.",
      explanation: "Menyebutkan rumus batas bawah/atas IQR (1.5 × IQR)."
    },
    {
      id: "sd-15",
      question: "Jelaskan perbedaan antara Korelasi dan Kausalitas dalam analisis data, beserta contoh ilustrasinya!",
      keywords: ["hubungan", "sebab", "akibat", "bersamaan", "variabel", "kausal"],
      minKeywords: 3,
      sampleAnswer: "Korelasi menunjukkan hubungan statistik atau pola perubahan bersamaan antara dua variabel, sedangkan kausalitas berarti satu variabel secara langsung menyebabkan perubahan variabel lain. Contoh: penjualan es krim berkorelasi positif dengan kasus tenggelam di musim panas, bukan karena es krim menyebabkan tenggelam, melainkan dipicu faktor ketiga yaitu cuaca panas.",
      explanation: "Menjelaskan bahwa korelasi tidak otomatis berarti sebab-akibat."
    },
    {
      id: "sd-16",
      question: "Mengapa fitur numerik perlu dilakukan Normalisasi atau Standardisasi (Feature Scaling) sebelum melatih algoritma tertentu?",
      keywords: ["skala", "rentang", "jarak", "knn", "svm", "gradient", "dominan"],
      minKeywords: 3,
      sampleAnswer: "Algoritma berbasis jarak (seperti KNN, K-Means, SVM) dan optimasi gradient descent sangat sensitif terhadap perbedaan skala fitur. Tanpa scaling, fitur dengan rentang besar (misal gaji jutaan) akan mendominasi fitur berskala kecil (misal usia puluhan). Standardisasi (Z-score) atau Normalisasi (Min-Max) menyamakan skala antarfitur.",
      explanation: "Menjelaskan dominasi fitur berskala besar pada algoritma berbasis jarak/gradien."
    },
    {
      id: "sd-17",
      question: "Jelaskan teknik One-Hot Encoding dan kapan teknik ini digunakan dalam Data Preparation!",
      keywords: ["kategorikal", "biner", "kolom", "dummy", "nominal", "numerik"],
      minKeywords: 3,
      sampleAnswer: "One-Hot Encoding mengubah variabel kategorikal nominal menjadi beberapa kolom biner (bernilai 0 atau 1) untuk setiap kategori uniknya. Teknik ini digunakan ketika algoritma machine learning membutuhkan input numerik dan kategori tersebut tidak memiliki tingkatan urutan (agar model tidak salah mengira kategori 3 lebih besar dari 1).",
      explanation: "Menjelaskan konversi kategori nominal menjadi vektor biner 0/1."
    },
    {
      id: "sd-18",
      question: "Apa fungsi pembagian dataset menjadi Training Set, Validation Set, dan Test Set?",
      keywords: ["latih", "hyperparameter", "uji", "evaluasi", "unseen", "generalisasi"],
      minKeywords: 3,
      sampleAnswer: "Training set digunakan untuk melatih parameter model; Validation set digunakan untuk menyetel hyperparameter dan memilih model terbaik selama pengembangan; Test set disimpan sebagai data baru (unseen data) untuk mengukur kemampuan generalisasi akhir model secara objektif.",
      explanation: "Membedakan fungsi latih, tuning (validasi), dan evaluasi akhir (test)."
    },
    {
      id: "sd-19",
      question: "Jelaskan cara kerja K-Fold Cross-Validation dan keunggulannya dibanding pembagian train-test tunggal!",
      keywords: ["fold", "lipat", "rata-rata", "bias", "iterasi", "subset"],
      minKeywords: 3,
      sampleAnswer: "Dalam K-Fold Cross-Validation, dataset dibagi menjadi K bagian (fold) sama besar. Model dilatih pada K-1 fold dan diuji pada 1 fold tersisa secara bergantian sebanyak K kali, lalu skornya dirata-ratakan. Keunggulannya adalah estimasi performa lebih stabil, mengurangi bias akibat kebetulan pembagian data, dan seluruh data pernah menjadi data uji.",
      explanation: "Menjelaskan pembagian K bagian, rotasi K iterasi, dan stabilitas evaluasi."
    },
    {
      id: "sd-20",
      question: "Jelaskan perbedaan antara masalah Klasifikasi dan Regresi dalam Supervised Learning beserta contoh algoritmanya!",
      keywords: ["diskrit", "kelas", "kontinu", "angka", "logistic", "linear", "tree"],
      minKeywords: 3,
      sampleAnswer: "Klasifikasi memprediksi label kategori diskrit (misal Ya/Tidak, jenis penyakit) dengan algoritma seperti Logistic Regression, Decision Tree Classifier, atau Random Forest. Regresi memprediksi nilai numerik kontinu (misal harga rumah, suhu) dengan algoritma seperti Linear Regression atau SVR.",
      explanation: "Membedakan output diskrit/kelas vs numerik kontinu serta contoh algoritma."
    },
    {
      id: "sd-21",
      question: "Apa itu Confusion Matrix? Jelaskan arti dari True Positive (TP), False Positive (FP), False Negative (FN), dan True Negative (TN)!",
      keywords: ["tp", "fp", "fn", "tn", "aktual", "prediksi", "tabel"],
      minKeywords: 3,
      sampleAnswer: "Confusion Matrix adalah tabel evaluasi klasifikasi yang membandingkan kelas aktual dan prediksi. TP: aktual positif diprediksi positif; TN: aktual negatif diprediksi negatif; FP (Type I Error): aktual negatif tetapi salah diprediksi positif; FN (Type II Error): aktual positif tetapi salah diprediksi negatif.",
      explanation: "Menjelaskan keempat sel Confusion Matrix dengan tepat."
    },
    {
      id: "sd-22",
      question: "Jelaskan perbedaan antara Precision dan Recall, dan berikan contoh kasus di mana Recall lebih diprioritaskan!",
      keywords: ["precision", "recall", "false positive", "false negative", "penyakit", "deteksi"],
      minKeywords: 3,
      sampleAnswer: "Precision mengukur ketepatan prediksi positif (TP / (TP + FP)), sedangkan Recall mengukur proporsi kelas positif aktual yang berhasil ditemukan (TP / (TP + FN)). Recall lebih diprioritaskan pada deteksi penyakit kanker atau penipuan, karena melewatkan kasus positif (False Negative) berakibat fatal.",
      explanation: "Membedakan fokus Precision vs Recall dan memberi contoh prioritas Recall."
    },
    {
      id: "sd-23",
      question: "Bagaimana cara kerja algoritma K-Means Clustering secara ringkas, dan apa peran parameter K?",
      keywords: ["centroid", "klaster", "jarak", "iterasi", "pusat", "konvergen"],
      minKeywords: 3,
      sampleAnswer: "Parameter K menentukan jumlah klaster yang diinginkan. Cara kerjanya: (1) Inisialisasi K titik pusat (centroid) secara acak; (2) Tetapkan setiap titik data ke centroid terdekat; (3) Hitung ulang posisi centroid sebagai rata-rata anggota klaster; (4) Ulangi langkah 2–3 hingga posisi centroid tidak lagi berubah (konvergen).",
      explanation: "Menyebutkan peran K, inisialisasi centroid, assignment jarak terdekat, dan pembaruan centroid."
    },
    {
      id: "sd-24",
      question: "Jelaskan apa yang dimaksud dengan Underfitting dan bagaimana ciri-cirinya pada kurva belajar model!",
      keywords: ["sederhana", "training", "testing", "bias", "tinggi", "pola"],
      minKeywords: 3,
      sampleAnswer: "Underfitting terjadi ketika model terlalu sederhana sehingga gagal menangkap pola dasar dalam data. Cirinya adalah error yang tinggi (atau akurasi rendah) baik pada data training maupun data testing (high bias). Solusinya meliputi menambah kompleksitas model, menambah fitur relevan, atau mengurangi regularisasi.",
      explanation: "Menjelaskan model terlalu sederhana sehingga performa buruk di train maupun test."
    },
    {
      id: "sd-25",
      question: "Apa perbedaan antara Bagging (seperti Random Forest) dan Boosting (seperti XGBoost) dalam Ensemble Learning?",
      keywords: ["paralel", "sekuensial", "berurutan", "varians", "bias", "pohon"],
      minKeywords: 3,
      sampleAnswer: "Bagging melatih banyak model secara paralel pada sampel bootstrap acak lalu menggabungkan hasilnya (voting/rata-rata) untuk menurunkan varians. Boosting melatih model secara sekuensial/berurutan di mana setiap model baru berfokus memperbaiki kesalahan model sebelumnya untuk menurunkan bias.",
      explanation: "Membedakan pelatihan paralel (Bagging) vs sekuensial korektif (Boosting)."
    },
    {
      id: "sd-26",
      question: "Mengapa visualisasi data penting dalam Sains Data, dan jenis grafik apa yang tepat untuk melihat tren waktu vs komposisi proporsi?",
      keywords: ["line chart", "garis", "pie", "bar", "tren", "waktu", "proporsi"],
      minKeywords: 3,
      sampleAnswer: "Visualisasi memudahkan manusia memahami pola, tren, dan anomali secara cepat serta mengkomunikasikan insight ke pemangku kepentingan. Untuk melihat tren dari waktu ke waktu digunakan Line Chart (grafik garis), sedangkan untuk komposisi/proporsi digunakan Stacked Bar Chart atau Pie Chart (untuk kategori sedikit).",
      explanation: "Menyebutkan manfaat visualisasi serta kecocokan Line Chart (waktu) dan Bar/Pie (proporsi)."
    },
    {
      id: "sd-27",
      question: "Jelaskan 3 kesalahan umum yang harus dihindari saat membuat grafik visualisasi data agar tidak menyesatkan audiens!",
      keywords: ["sumbu", "nol", "3d", "skala", "warna", "label"],
      minKeywords: 2,
      sampleAnswer: "Kesalahan umum dalam visualisasi meliputi: (1) Memotong sumbu Y tidak dari nol pada Bar Chart sehingga perbedaan tampak dibesar-besarkan; (2) Menggunakan efek 3D yang mendistorsi ukuran area; (3) Menggunakan terlalu banyak kategori pada Pie Chart atau skema warna yang membingungkan tanpa label yang jelas.",
      explanation: "Menyebutkan prinsip integritas visual seperti sumbu nol, menghindari 3D distorsi, dan kejelasan label."
    },
    {
      id: "sd-28",
      question: "Apa fungsi utama library Pandas, NumPy, dan Scikit-Learn dalam ekosistem Sains Data Python?",
      keywords: ["dataframe", "array", "matriks", "machine learning", "tabular", "model"],
      minKeywords: 3,
      sampleAnswer: "NumPy menyediakan struktur array multidimensi dan operasi komputasi numerik/aljabar linear yang cepat. Pandas menyediakan struktur DataFrame dan Series untuk manipulasi, pembersihan, dan analisis data tabular. Scikit-Learn menyediakan algoritma machine learning standar, preprocessing, dan evaluasi model.",
      explanation: "Menjelaskan peran spesifik NumPy, Pandas, dan Scikit-Learn."
    },
    {
      id: "sd-29",
      question: "Jelaskan peran bahasa pemrograman R dalam Sains Data dan sebutkan paket populer yang sering digunakan di R!",
      keywords: ["statistik", "ggplot2", "dplyr", "tidyverse", "visualisasi", "akademik"],
      minKeywords: 2,
      sampleAnswer: "R dirancang khusus untuk komputasi statistik, analisis data eksploratif, dan riset akademik dengan dukungan visualisasi yang kuat. Paket populer di R antara lain ekosistem Tidyverse seperti ggplot2 (visualisasi), dplyr (manipulasi data), tidyr, dan caret/tidymodels (pemodelan).",
      explanation: "Menyebutkan kekuatan statistik R dan paket seperti ggplot2/dplyr/tidyverse."
    },
    {
      id: "sd-30",
      question: "Jelaskan konsep Text Mining / Natural Language Processing (NLP) dan sebutkan 3 tahap preprocessing teks dasar!",
      keywords: ["tokenisasi", "stopword", "stemming", "lemmatization", "lowercase", "teks"],
      minKeywords: 3,
      sampleAnswer: "NLP/Text Mining adalah metode mengekstrak informasi dan pola dari data teks tidak terstruktur. Tahap preprocessing dasar meliputi: (1) Case folding (mengubah ke huruf kecil) dan pembersihan tanda baca; (2) Tokenisasi (memecah kalimat menjadi kata/token); (3) Stopword removal (menghapus kata umum tidak bermakna) dan Stemming/Lemmatization (mengembalikan ke kata dasar).",
      explanation: "Menyebutkan definisi NLP dan minimal 3 langkah preprocessing teks."
    },
    {
      id: "sd-31",
      question: "Bagaimana representasi teks TF-IDF (Term Frequency - Inverse Document Frequency) bekerja dalam analisis teks?",
      keywords: ["frekuensi", "dokumen", "bobot", "jarang", "umum", "vektor"],
      minKeywords: 3,
      sampleAnswer: "TF-IDF memberi bobot numerik pada kata berdasarkan seberapa sering kata muncul dalam satu dokumen (TF) dikalikan kebalikan frekuensi kemunculannya di seluruh koleksi dokumen (IDF). Tujuannya memberi bobot tinggi pada kata yang khas/penting di dokumen tertentu dan menekan bobot kata yang terlalu umum muncul di semua dokumen.",
      explanation: "Menjelaskan kombinasi frekuensi lokal (TF) dan kelangkaan global (IDF)."
    },
    {
      id: "sd-32",
      question: "Jelaskan apa yang dimaksud dengan Dimensionality Reduction (misalnya PCA) dan mengapa teknik ini dibutuhkan!",
      keywords: ["fitur", "dimensi", "pca", "komponen", "varians", "komputasi", "curse"],
      minKeywords: 3,
      sampleAnswer: "Dimensionality Reduction adalah proses mengurangi jumlah variabel/fitur dengan tetap mempertahankan informasi penting sebanyak mungkin. PCA (Principal Component Analysis) melakukannya dengan memproyeksikan fitur ke komponen utama yang menangkap varians terbesar. Ini dibutuhkan untuk mengatasi curse of dimensionality, mempercepat komputasi, dan memudahkan visualisasi.",
      explanation: "Menjelaskan reduksi jumlah fitur dengan mempertahankan varians/informasi utama."
    },
    {
      id: "sd-33",
      question: "Jelaskan apa itu Data Leakage (kebocoran data) dalam pemodelan Machine Learning dan cara mencegahnya!",
      keywords: ["test", "informasi", "scaling", "pipeline", "split", "latih"],
      minKeywords: 3,
      sampleAnswer: "Data leakage terjadi ketika informasi dari data uji (test set) atau target masa depan secara tidak sengaja ikut masuk ke proses pelatihan, membuat skor evaluasi tampak sangat tinggi namun gagal di dunia nyata. Pencegahannya: selalu pisahkan train-test split terlebih dahulu sebelum melakukan scaling, imputasi, atau seleksi fitur (gunakan Pipeline).",
      explanation: "Menjelaskan masuknya informasi test/target ke training dan solusi split sebelum preprocessing."
    },
    {
      id: "sd-34",
      question: "Apa perbedaan antara Data Warehouse dan Data Lake dalam arsitektur penyimpanan data modern?",
      keywords: ["terstruktur", "mentah", "raw", "schema", "etl", "elt", "skala"],
      minKeywords: 3,
      sampleAnswer: "Data Warehouse menyimpan data terstruktur yang sudah dibersihkan dan terintegrasi untuk kebutuhan pelaporan/BI (menggunakan pendekatan schema-on-write / ETL). Data Lake menyimpan seluruh data dalam format mentah (terstruktur, semi-terstruktur, dan tidak terstruktur) dalam skala besar dan baru diberi struktur saat dibaca (schema-on-read / ELT).",
      explanation: "Membedakan data terolah/terstruktur (Warehouse) vs data mentah beragam format (Lake)."
    },
    {
      id: "sd-35",
      question: "Jelaskan peran Apache Hadoop (HDFS & MapReduce) dan Apache Spark dalam pemrosesan Big Data!",
      keywords: ["terdistribusi", "hdfs", "memory", "ram", "cepat", "klaster"],
      minKeywords: 3,
      sampleAnswer: "Hadoop menyediakan penyimpanan file terdistribusi (HDFS) di banyak node komoditas dan model pemrosesan paralel MapReduce berbasis disk. Apache Spark adalah mesin komputasi terdistribusi yang memproses data di dalam memori (in-memory/RAM), sehingga jauh lebih cepat dari MapReduce terutama untuk iterasi machine learning dan streaming.",
      explanation: "Menjelaskan penyimpanan terdistribusi HDFS dan keunggulan pemrosesan in-memory Spark."
    },
    {
      id: "sd-36",
      question: "Jelaskan perbedaan antara analisis Deskriptif, Diagnostik, Prediktif, dan Preskriptif dalam Sains Data!",
      keywords: ["apa", "mengapa", "masa depan", "prediksi", "rekomendasi", "keputusan"],
      minKeywords: 3,
      sampleAnswer: "Deskriptif menjawab 'apa yang terjadi' melalui ringkasan data historis. Diagnostik menjawab 'mengapa hal itu terjadi' lewat penelusuran akar masalah. Prediktif memperkirakan 'apa yang kemungkinan terjadi di masa depan' dengan model statistik/ML. Preskriptif memberikan rekomendasi 'tindakan terbaik yang harus diambil'.",
      explanation: "Menjelaskan keempat tingkatan analitik beserta pertanyaan utamanya."
    },
    {
      id: "sd-37",
      question: "Dalam statistika inferensial, jelaskan secara singkat konsep Uji Hipotesis (H0, H1, dan p-value)!",
      keywords: ["h0", "h1", "p-value", "alpha", "signifikansi", "tolak"],
      minKeywords: 3,
      sampleAnswer: "Uji hipotesis menguji klaim tentang populasi menggunakan sampel. H0 (hipotesis nol) menyatakan tidak ada efek/perbedaan, sedangkan H1 (hipotesis alternatif) menyatakan ada efek/perbedaan. P-value adalah probabilitas memperoleh hasil se-ekstrem data sampel jika H0 benar; jika p-value lebih kecil dari tingkat signifikansi alpha (misal 0.05), maka H0 ditolak.",
      explanation: "Menjelaskan definisi H0, H1, dan aturan pengambilan keputusan berdasarkan p-value vs alpha."
    },
    {
      id: "sd-38",
      question: "Apa yang dimaksud dengan Web Scraping dan aspek etika/legal apa yang harus diperhatikan saat melakukannya?",
      keywords: ["html", "ekstrak", "robots.txt", "izin", "privasi", "beban", "server"],
      minKeywords: 3,
      sampleAnswer: "Web scraping adalah teknik otomatis mengekstrak data dari halaman web (HTML). Aspek etika/legal yang wajib diperhatikan antara lain mematuhi aturan robots.txt dan Terms of Service situs, tidak membebani server target (rate limiting), menghormati hak cipta, serta melindungi data pribadi sesuai regulasi privasi.",
      explanation: "Menyebutkan definisi ekstraksi data web dan etika (robots.txt, rate limit, privasi/hak cipta)."
    },
    {
      id: "sd-39",
      question: "Jelaskan bagaimana sistem rekomendasi (Recommendation System) bekerja dengan pendekatan Collaborative Filtering vs Content-Based Filtering!",
      keywords: ["pengguna", "kemiripan", "item", "atribut", "rating", "preferensi"],
      minKeywords: 3,
      sampleAnswer: "Collaborative Filtering merekomendasikan item berdasarkan kemiripan perilaku/rating antar pengguna (misal pengguna yang mirip dengan Anda menyukai produk X). Content-Based Filtering merekomendasikan item berdasarkan kemiripan atribut/fitur item dengan riwayat item yang disukai pengguna sebelumnya.",
      explanation: "Membedakan kemiripan perilaku pengguna vs kemiripan fitur/atribut item."
    },
    {
      id: "sd-40",
      question: "Jelaskan masalah Etika dan Bias Algoritma (Algorithmic Bias) dalam penerapan Sains Data di masyarakat!",
      keywords: ["bias", "historis", "diskriminasi", "adil", "transparan", "privasi"],
      minKeywords: 3,
      sampleAnswer: "Bias algoritma terjadi ketika model menghasilkan keputusan yang tidak adil atau diskriminatif terhadap kelompok tertentu, biasanya karena data latih historis sudah mengandung bias sosial atau kurang representatif. Praktisi sains data harus mengaudit keadilan model (fairness), menjaga transparansi, dan melindungi privasi data individu.",
      explanation: "Menjelaskan sumber bias dari data latih serta dampaknya terhadap keadilan keputusan."
    },
    {
      id: "sd-41",
      question: "Apa perbedaan antara Data Time Series (runtun waktu) dengan data tabular biasa, dan teknik validasi apa yang tepat untuk Time Series?",
      keywords: ["urutan", "waktu", "kronologis", "masa depan", "split", "musiman"],
      minKeywords: 3,
      sampleAnswer: "Data Time Series memiliki ketergantungan urutan kronologis antar waktu (tren, musiman, autokorelasi) sehingga tidak boleh diacak sembarangan. Validasi harus menggunakan Time-Based Split (Walk-Forward / Rolling Origin Validation), di mana data masa lalu melatih model untuk memprediksi data masa depan agar tidak terjadi kebocoran informasi waktu.",
      explanation: "Menekankan sifat kronologis dan larangan random shuffle pada validasi Time Series."
    },
    {
      id: "sd-42",
      question: "Jelaskan fungsi Metrik R-Squared (R²) dan RMSE (Root Mean Squared Error) dalam mengevaluasi model Regresi!",
      keywords: ["varians", "error", "selisih", "akar", "prediksi", "aktual"],
      minKeywords: 3,
      sampleAnswer: "RMSE mengukur akar rata-rata kuadrat selisih antara nilai prediksi dan nilai aktual dalam satuan yang sama dengan target; semakin kecil RMSE semakin akurat model. R-Squared (koefisien determinasi) menunjukkan proporsi varians variabel target yang berhasil dijelaskan oleh model (rentang 0 hingga 1).",
      explanation: "Menjelaskan arti skala error RMSE dan proporsi varians yang dijelaskan R²."
    },
    {
      id: "sd-43",
      question: "Bagaimana teknik Feature Engineering dapat meningkatkan performa model Machine Learning secara signifikan?",
      keywords: ["fitur baru", "domain", "ekstraksi", "interaksi", "transformasi", "performa"],
      minKeywords: 2,
      sampleAnswer: "Feature Engineering adalah proses menciptakan fitur baru atau mentransformasi fitur mentah menggunakan pengetahuan domain agar pola lebih mudah ditangkap model. Contohnya mengekstrak hari libur/akhir pekan dari kolom tanggal, menghitung rasio pengeluaran terhadap pendapatan, atau membuat fitur agregasi perilaku pelanggan.",
      explanation: "Menjelaskan penciptaan/transformasi fitur berbasis domain knowledge."
    },
    {
      id: "sd-44",
      question: "Jelaskan konsep Association Rule Mining (contohnya algoritma Apriori) dan dua metrik utamanya (Support & Confidence)!",
      keywords: ["keranjang", "asosiasi", "support", "confidence", "bersamaan", "transaksi"],
      minKeywords: 3,
      sampleAnswer: "Association Rule Mining menemukan aturan keterkaitan antar-item yang sering dibeli bersamaan (Market Basket Analysis). Support mengukur seberapa sering kombinasi item muncul dalam seluruh transaksi, sedangkan Confidence mengukur peluang item B ikut dibeli jika item A sudah dibeli.",
      explanation: "Menjelaskan analisis keranjang belanja serta definisi Support dan Confidence."
    },
    {
      id: "sd-45",
      question: "Apa yang dimaksud dengan Anomali / Anomaly Detection dan sebutkan 2 contoh penerapannya di industri!",
      keywords: ["menyimpang", "tidak biasa", "penipuan", "fraud", "intrusi", "kerusakan"],
      minKeywords: 3,
      sampleAnswer: "Anomaly Detection adalah teknik mengidentifikasi pola data yang menyimpang jauh dari perilaku normal yang diharapkan. Contoh penerapannya: (1) Deteksi transaksi penipuan kartu kredit (fraud detection) di perbankan; (2) Deteksi intrusi jaringan siber atau kerusakan dini mesin pabrik (predictive maintenance).",
      explanation: "Menjelaskan identifikasi pola menyimpang beserta 2 contoh nyata."
    },
    {
      id: "sd-46",
      question: "Jelaskan perbedaan antara SQL dan NoSQL dalam pengelolaan data untuk proyek Sains Data!",
      keywords: ["relasional", "skema", "tabel", "fleksibel", "dokumen", "skala"],
      minKeywords: 3,
      sampleAnswer: "SQL (basis data relasional) menyimpan data dalam tabel dengan skema tetap dan mendukung transaksi ACID yang kuat, cocok untuk data terstruktur. NoSQL (seperti MongoDB, Cassandra) memiliki skema fleksibel (dokumen, key-value, graph) dan mudah diskalakan secara horizontal untuk data semi/tidak terstruktur berskala besar.",
      explanation: "Membedakan skema kaku/relasional SQL vs skema fleksibel/skalabilitas horizontal NoSQL."
    },
    {
      id: "sd-47",
      question: "Apa yang dimaksud dengan Data Governance dan mengapa penting dalam ekosistem Sains Data perusahaan?",
      keywords: ["kualitas", "keamanan", "akses", "kebijakan", "kepatuhan", "konsisten"],
      minKeywords: 3,
      sampleAnswer: "Data Governance adalah kerangka kebijakan, standar, dan tanggung jawab untuk mengelola ketersediaan, kegunaan, integritas, dan keamanan data organisasi. Ini penting agar tim Sains Data bekerja menggunakan data yang akurat, konsisten, terdokumentasi jelas, serta aman dari pelanggaran privasi.",
      explanation: "Menyebutkan pengelolaan kualitas, keamanan, akses, dan kepatuhan data."
    },
    {
      id: "sd-48",
      question: "Jelaskan konsep Model Drift (atau Data Drift) setelah model Machine Learning di-deploy ke produksi!",
      keywords: ["perubahan", "distribusi", "menurun", "produksi", "monitoring", "retrain"],
      minKeywords: 3,
      sampleAnswer: "Data Drift terjadi ketika distribusi data input di dunia nyata berubah dibandingkan data saat pelatihan (misalnya perubahan perilaku belanja saat pandemi). Akibatnya performa prediksi model menurun seiring waktu (model decay). Oleh karena itu diperlukan monitoring berkala dan pelatihan ulang (retraining) model.",
      explanation: "Menjelaskan pergeseran distribusi data produksi, penurunan akurasi, dan perlunya retraining."
    },
    {
      id: "sd-49",
      question: "Mengapa interpretabilitas/explainability model (XAI) penting terutama pada sektor perbankan dan kesehatan?",
      keywords: ["alasan", "keputusan", "transparan", "kepercayaan", "regulasi", "audit"],
      minKeywords: 3,
      sampleAnswer: "Pada sektor sensitif seperti persetujuan kredit bank atau diagnosis medis, pemangku kepentingan dan regulator menuntut alasan logis di balik keputusan model, bukan sekadar kotak hitam (black box). Explainable AI (XAI) membangun kepercayaan pengguna, memudahkan audit kesalahan, dan memenuhi kepatuhan regulasi.",
      explanation: "Menekankan transparansi alasan keputusan pada domain berisiko tinggi."
    },
    {
      id: "sd-50",
      question: "Ringkaslah faktor-faktor kunci yang menentukan keberhasilan sebuah proyek Sains Data dari awal hingga implementasi!",
      keywords: ["masalah bisnis", "kualitas data", "kolaborasi", "evaluasi", "deployment", "komunikasi"],
      minKeywords: 3,
      sampleAnswer: "Keberhasilan proyek Sains Data ditentukan oleh: (1) Rumusan masalah bisnis yang jelas dan terukur; (2) Ketersediaan serta kualitas data yang baik; (3) Pemilihan metrik evaluasi yang tepat; (4) Kolaborasi erat antara tim data dan pemilik bisnis; serta (5) Strategi deployment dan pemantauan berkelanjutan agar memberi dampak nyata.",
      explanation: "Mencakup keselarasan masalah bisnis, kualitas data, kolaborasi, dan implementasi berdampak."
    }
  ]
};
