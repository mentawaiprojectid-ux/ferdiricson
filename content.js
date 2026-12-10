/* Isi website Ferdi Ricson. Edit file ini lalu deploy ulang.
   Bagian "teaching" bisa diisi lewat panel admin (alamat/#admin) lalu "Unduh content.js". */
window.SITE = {
  version: "1.0.0",
  name: "Ferdi Ricson",
  url: "https://ferdiricson.vercel.app",
  photo: "", /* isi "foto-ferdi.jpg" setelah file fotonya dimasukkan ke folder yang sama */
  contact: {
    email: "ricsonsiribaru@gmail.com",
    whatsapp: "6281253462189",
    whatsappDisplay: "0812-5346-2189",
    linkedin: "https://www.linkedin.com/in/ferdiricson",
    linkedinHandle: "ferdiricson",
    instagram: "https://www.instagram.com/ferdiricson/",
    instagramHandle: "@ferdiricson"
  },
  mentawai: { handle: "mentawaiproject.id", url: "https://www.instagram.com/mentawaiproject.id/" },
  links: { guru: "https://app-guru-ytp.vercel.app", catalog: "https://zerotoonecatalog.vercel.app" },

  teaching: {
    show: false,
    place: { id: "", en: "" },
    subject: { id: "", en: "" },
    level: { id: "", en: "" },
    since: { id: "", en: "" },
    desc: { id: "", en: "" }
  },

  t: {
    en: {
      nav: { home: "Home", about: "About", work: "Work", ideas: "Ideas", connect: "Connect" },
      ui: {
        skip: "Skip to content", install: "Install", lang: "Language", theme: "Toggle theme",
        open: "Open", visit: "Visit", close: "Close", details: "See details",
        igLive: "Live view from Instagram (needs internet)", igOpen: "Open @mentawaiproject.id",
        igReload: "Reload", igOffline: "You are offline. Open Instagram when you are back online.",
        igNote: "If the feed does not appear, use the button to open the profile directly.",
        goal: "Goal", built: "What it is", role: "My role", link: "Link",
        promptLabel: "A question to think about", readIdeas: "Follow my ideas on Instagram",
        formName: "Your name", formMsg: "Your message", formSend: "Send via WhatsApp",
        formNote: "Opens WhatsApp with your message ready. Nothing is stored on this site.",
        formErr: "Please write your name and message first.",
        waGreeting: "Hello Ferdi, I am", copied: "Copied",
        approach: "My Project Approach", values: "My Core Values", direction: "Our Direction",
        focus: "My Focus", keyInit: "Key Initiatives", tagline: "Tagline", brandPhil: "Brand Philosophy",
        teachPlace: "Where", teachSubject: "Subject", teachLevel: "Level", teachSince: "Since"
      },
      role: "Educator · Thinker · Builder",
      tag: "Learning with Purpose. Thinking with Perspective. Building for Impact.",
      hero: {
        hi: "Hi, I'm",
        p1: "I am an educator, thinker, and builder passionate about education, ideas, technology, and creating meaningful solutions.",
        p2: "I explore ideas, share knowledge, and build projects that turn possibilities into something real.",
        p3: "From education in remote communities to digital product development, I believe meaningful change begins with knowledge, grows through critical thinking, and becomes real through action.",
        motto: ["I Educate.", "I Think.", "I Build."],
        cta: ["Explore My Work", "About Me", "Let's Connect"]
      },
      about: {
        eyebrow: "02 — About Me",
        title: "A Journey of Learning, Teaching, and Building.",
        paras: [
          "I am Ferdi Ricson, an individual driven by curiosity, learning, and the desire to create meaningful contributions.",
          "My journey began in a rural environment where I experienced the importance of education and the opportunities it can create.",
          "I pursued Mathematics Education and became involved in teaching in a remote area. This experience allowed me to see education beyond textbooks and classrooms. It introduced me to the realities, challenges, and opportunities surrounding education in underserved communities.",
          "These experiences shaped the way I see the world.",
          "I became increasingly interested in developing ideas, exploring technology, building digital products, and creating initiatives that address real-world challenges.",
          "Today, my interests and activities revolve around three interconnected identities: Educator, Thinker, and Builder.",
          "I am still learning, experimenting, and developing. I don't believe growth is about having everything figured out. It is about staying curious, taking action, and continuously creating value."
        ]
      },
      philo: {
        eyebrow: "03 — Philosophy & Values",
        title: "What I Believe In",
        lead: "I believe knowledge should lead to action.",
        lead2: "Learning is not simply about collecting information. It is about understanding, developing the ability to do something, and eventually creating something meaningful.",
        steps: [
          { k: "Tahu", d: "Knowledge gives us awareness and understanding." },
          { k: "Bisa", d: "Skills transform knowledge into capability." },
          { k: "Buat", d: "Action turns capability into meaningful contributions." }
        ],
        values: [
          { t: "Continuous Learning", d: "Growth begins with curiosity and the willingness to keep learning." },
          { t: "Critical Thinking", d: "Question assumptions, examine perspectives, and seek solutions rather than simply accepting things as they are." },
          { t: "Action Over Ideas", d: "Ideas become valuable when we have the courage to turn them into action." },
          { t: "Equal Opportunities in Education", d: "Where someone is born should not determine how far they can learn, grow, and contribute." },
          { t: "Building with Purpose", d: "I believe in creating things that solve problems, deliver value, and make a meaningful difference." }
        ]
      },
      what: {
        eyebrow: "04 — What I Do",
        title: "Three Pillars. One Direction.",
        sub: "My work and interests are connected through three main pillars.",
        pillars: [
          { k: "Educator", tag: "Sharing Knowledge. Creating Opportunities.",
            d: "I am passionate about education, teaching, and helping people access knowledge and develop their potential.",
            items: ["Teaching and learning facilitation.", "Educational content development.", "Learning resource development.", "Exploring accessible educational solutions.", "Supporting educational initiatives in underserved communities."] },
          { k: "Thinker", tag: "Exploring Ideas. Challenging Perspectives.",
            d: "I enjoy exploring ideas, analyzing social phenomena, questioning assumptions, and developing perspectives that encourage people to think differently.",
            items: ["Critical thinking and analysis.", "Education and social issues.", "Writing and content creation.", "Youth development.", "Research and idea exploration."] },
          { k: "Builder", tag: "Turning Ideas into Something Real.",
            d: "I enjoy transforming ideas into practical projects, digital products, and initiatives.",
            items: ["Digital product development.", "Project and initiative development.", "Exploring AI tools and technology.", "Digital entrepreneurship.", "Building practical solutions."] }
        ]
      },
      projects: {
        eyebrow: "05 — Projects & Initiatives",
        title: "Ideas Worth Building. Projects Worth Growing.",
        sub: "I believe meaningful ideas should not remain ideas. They deserve to be explored, tested, and developed into something useful. Here are some initiatives I am involved in building.",
        mentawai: {
          name: "Mentawai Project", tags: "Education · Youth Development · Social Impact",
          d1: "An educational and youth-focused initiative based in the Mentawai Islands, West Sumatra.",
          d2: "Mentawai Project aims to support young people through educational opportunities, knowledge access, and community-based initiatives. Its focus is to help young people discover opportunities, develop their potential, and take meaningful steps toward their future.",
          items: [
            { t: "Kakak Asuh", d: "A mentoring initiative connecting university students with younger students to help them navigate their educational pathways." },
            { t: "Library 30 Menit", d: "A digital reading initiative providing practical and accessible learning resources for young people." },
            { t: "Youth Development", d: "Exploring educational activities, knowledge-sharing opportunities, and initiatives that support young people's growth." }
          ],
          focus: "Initiative Development · Educational Programs · Project Development"
        },
        zto: {
          name: "ZERO TO ONE", tags: "Digital Products · Technology · Entrepreneurship",
          d1: "ZERO TO ONE is a digital business focused on providing digital tools, applications, and products that help people learn, work, and grow.",
          d2: "Built around the idea that progress begins with the first step, ZERO TO ONE aims to make useful digital solutions more accessible.",
          dir: ["Digital products and tools.", "AI-powered productivity solutions.", "Digital applications and services.", "Building a digital product ecosystem."],
          philo: "From Zero to One. From Possibility to Progress.",
          tagline: "Your Digital Tools, One Step Ahead."
        }
      },
      products: {
        eyebrow: "06 — Products I Build",
        title: "Turning Ideas into Digital Solutions.",
        sub: "I explore technology and digital tools to create practical products that support education, productivity, and everyday activities.",
        items: [
          { n: "Aplikasi Guru YTP", tags: "Education Technology · Web Application",
            d: "A web-based application developed to support teachers and their educational activities. The application is part of my exploration of how technology can make educational workflows more accessible and practical.",
            link: "guru", label: "Open the app" },
          { n: "ZERO TO ONE Catalog", tags: "Digital Commerce · Product Showcase",
            d: "A digital product catalog designed to introduce products, organize information, and make it easier for customers to explore available digital solutions.",
            link: "catalog", label: "Open the catalog" },
          { n: "Library 30 Menit", tags: "Digital Learning · Educational Resources",
            d: "A learning resource initiative designed to make practical knowledge more accessible through short and approachable digital reading materials. Developed as part of Mentawai Project's educational initiatives.",
            link: "mentawai", label: "See Mentawai Project" }
        ]
      },
      works: {
        eyebrow: "07 — Selected Works",
        title: "Behind Every Project, There Is a Process.",
        sub: "I believe the value of building something is not only in the final result but also in the process of understanding problems, exploring possibilities, and developing solutions. Each project represents an opportunity to learn, experiment, and create something useful.",
        steps: [
          { k: "Identify", d: "Understand the problem." },
          { k: "Explore", d: "Research and develop ideas." },
          { k: "Design", d: "Plan a practical solution." },
          { k: "Build", d: "Turn the idea into something tangible." },
          { k: "Improve", d: "Learn from feedback and continue developing." }
        ],
        casesTitle: "Project snapshots",
        cases: [
          { n: "Mentawai Project", tag: "Education · Youth Development",
            goal: "Help young people discover opportunities, develop their potential, and take meaningful steps toward their future.",
            built: "An educational and youth-focused initiative in the Mentawai Islands, with Kakak Asuh (mentoring), Library 30 Menit (digital reading), and youth development activities.",
            role: "Initiative Development · Educational Programs · Project Development", link: "mentawai", label: "Open Instagram" },
          { n: "Aplikasi Guru YTP", tag: "Education Technology · Web App",
            goal: "Support teachers and their educational activities, and explore how technology can make educational workflows more accessible and practical.",
            built: "A web-based application for teachers.",
            role: "Digital product development", link: "guru", label: "Open the app" },
          { n: "ZERO TO ONE Catalog", tag: "Digital Commerce · Showcase",
            goal: "Introduce products, organize information, and make it easier for customers to explore available digital solutions.",
            built: "A digital product catalog website for ZERO TO ONE.",
            role: "Digital product development", link: "catalog", label: "Open the catalog" }
        ]
      },
      ideas: {
        eyebrow: "08 — Ideas & Perspectives",
        title: "Thinking Beyond What We Already Know.",
        sub: "I enjoy exploring ideas and sharing perspectives about the things happening around us. Through writing and content creation, I want to encourage people to question, reflect, and see familiar situations from different perspectives.",
        topicsTitle: "Topics I Explore",
        topics: [
          { k: "Education and Knowledge", q: "Who gets access to knowledge, and what stands in the way?" },
          { k: "Youth and Personal Development", q: "What does a young person need to take the first step?" },
          { k: "Critical Thinking", q: "Which assumptions do we accept without asking why?" },
          { k: "Social Phenomena", q: "What looks normal around us but deserves a second look?" },
          { k: "Technology and Digital Opportunities", q: "How can technology open doors instead of widening gaps?" },
          { k: "Stories and Realities from Remote Communities", q: "What do textbooks leave out about life far from the city?" }
        ],
        goal: "My goal is not simply to share opinions, but to encourage better questions, deeper thinking, and meaningful action."
      },
      journey: {
        eyebrow: "09 — Journey & Experience",
        title: "Still Learning. Still Growing. Still Building.",
        sub: "My journey is an ongoing process of learning, teaching, experimenting, and creating.",
        items: [
          { k: "Education", d: "Mathematics Education — academic journey supported by the Tangan Pengharapan scholarship." },
          { k: "Teaching Experience", d: "Engaged in teaching and educational activities in remote communities." },
          { k: "Community Initiatives", d: "Developing Mentawai Project to explore educational opportunities and youth development." },
          { k: "Digital Entrepreneurship", d: "Building ZERO TO ONE and exploring opportunities in digital products and technology." },
          { k: "Continuous Development", d: "Exploring ideas, improving skills, experimenting with technology, and developing meaningful projects." }
        ]
      },
      teaching: { eyebrow: "Teaching", title: "Where Ideas Meet the Classroom." },
      connect: {
        eyebrow: "10 — Let's Connect",
        title: "Let's Build Something Meaningful.",
        paras: [
          "I believe great opportunities often begin with conversations, shared ideas, and people who are willing to build something together.",
          "I am open to connecting with individuals, educators, students, communities, organizations, and fellow builders who share an interest in education, technology, ideas, and meaningful initiatives.",
          "Whether you want to discuss an idea, explore a collaboration, or simply exchange perspectives, I'd be glad to connect. Let's learn, think, and build together."
        ]
      },
      footer: { end: "Stay Curious. Keep Learning. Build Something Meaningful.", rights: "All Rights Reserved." }
    },

    id: {
      nav: { home: "Beranda", about: "Tentang", work: "Karya", ideas: "Ide", connect: "Kontak" },
      ui: {
        skip: "Langsung ke konten", install: "Pasang", lang: "Bahasa", theme: "Ganti tema",
        open: "Buka", visit: "Kunjungi", close: "Tutup", details: "Lihat detail",
        igLive: "Tampilan langsung dari Instagram (butuh internet)", igOpen: "Buka @mentawaiproject.id",
        igReload: "Muat ulang", igOffline: "Kamu sedang offline. Buka Instagram saat sudah online.",
        igNote: "Jika feed tidak muncul, pakai tombol untuk membuka profilnya langsung.",
        goal: "Tujuan", built: "Bentuknya", role: "Peran saya", link: "Tautan",
        promptLabel: "Pertanyaan untuk direnungkan", readIdeas: "Ikuti gagasan saya di Instagram",
        formName: "Nama kamu", formMsg: "Pesan kamu", formSend: "Kirim lewat WhatsApp",
        formNote: "Membuka WhatsApp dengan pesan yang sudah siap. Tidak ada data yang disimpan di situs ini.",
        formErr: "Tulis nama dan pesanmu dulu ya.",
        waGreeting: "Halo Ferdi, saya", copied: "Tersalin",
        approach: "Pendekatan Proyek Saya", values: "Nilai Utama Saya", direction: "Arah Kami",
        focus: "Fokus Saya", keyInit: "Inisiatif Utama", tagline: "Tagline", brandPhil: "Filosofi Brand",
        teachPlace: "Lokasi", teachSubject: "Mata pelajaran", teachLevel: "Jenjang", teachSince: "Sejak"
      },
      role: "Pendidik · Pemikir · Builder",
      tag: "Belajar dengan Tujuan. Berpikir dengan Perspektif. Membangun untuk Dampak.",
      hero: {
        hi: "Halo, saya",
        p1: "Saya adalah seorang pendidik, pemikir, dan builder yang memiliki ketertarikan pada pendidikan, pengembangan ide, teknologi, dan penciptaan solusi yang bermakna.",
        p2: "Saya mengeksplorasi ide, berbagi pengetahuan, dan membangun berbagai proyek untuk mengubah kemungkinan menjadi sesuatu yang nyata.",
        p3: "Dari pendidikan di daerah pedalaman hingga pengembangan produk digital, saya percaya bahwa perubahan bermakna dimulai dari pengetahuan, berkembang melalui pemikiran kritis, dan diwujudkan melalui tindakan.",
        motto: ["Saya Mengajar.", "Saya Berpikir.", "Saya Membangun."],
        cta: ["Lihat Karya Saya", "Tentang Saya", "Mari Terhubung"]
      },
      about: {
        eyebrow: "02 — Tentang Saya",
        title: "Perjalanan Belajar, Mengajar, dan Membangun.",
        paras: [
          "Saya Ferdi Ricson, seseorang yang memiliki rasa ingin tahu, semangat belajar, dan keinginan untuk memberikan kontribusi yang bermakna.",
          "Perjalanan saya dimulai dari lingkungan desa yang memperkenalkan saya pada pentingnya pendidikan dan berbagai kesempatan yang dapat diciptakannya.",
          "Saya menempuh bidang Pendidikan Matematika dan terlibat dalam kegiatan mengajar di daerah pedalaman. Pengalaman ini membuat saya memahami pendidikan bukan hanya sebagai buku dan ruang kelas, tetapi juga sebagai realitas, tantangan, dan kesempatan bagi masyarakat.",
          "Pengalaman tersebut membentuk cara saya memandang dunia.",
          "Saya mulai semakin tertarik mengembangkan ide, mengeksplorasi teknologi, membangun produk digital, dan menciptakan berbagai inisiatif untuk menjawab persoalan nyata.",
          "Saat ini, perjalanan saya berpusat pada tiga identitas yang saling terhubung: Educator, Thinker, dan Builder.",
          "Saya masih terus belajar, bereksperimen, dan berkembang. Bagi saya, bertumbuh bukan tentang mengetahui segalanya, tetapi tentang menjaga rasa ingin tahu, berani bertindak, dan terus menciptakan nilai."
        ]
      },
      philo: {
        eyebrow: "03 — Filosofi & Nilai",
        title: "Apa yang Saya Yakini",
        lead: "Saya percaya pengetahuan harus mengarah pada tindakan.",
        lead2: "Belajar bukan sekadar mengumpulkan informasi, tetapi memahami, mengembangkan kemampuan untuk melakukan sesuatu, dan pada akhirnya menciptakan sesuatu yang bermakna.",
        steps: [
          { k: "Tahu", d: "Pengetahuan memberi kita kesadaran dan pemahaman." },
          { k: "Bisa", d: "Keterampilan mengubah pengetahuan menjadi kemampuan." },
          { k: "Buat", d: "Tindakan mengubah kemampuan menjadi kontribusi yang bermakna." }
        ],
        values: [
          { t: "Belajar Tanpa Henti", d: "Pertumbuhan dimulai dari rasa ingin tahu dan kemauan untuk terus belajar." },
          { t: "Berpikir Kritis", d: "Mempertanyakan asumsi, menelaah sudut pandang, dan mencari solusi, bukan sekadar menerima keadaan." },
          { t: "Tindakan di Atas Ide", d: "Ide menjadi berharga ketika kita berani mewujudkannya." },
          { t: "Kesempatan Pendidikan yang Setara", d: "Tempat seseorang lahir tidak boleh menentukan sejauh mana ia dapat belajar, berkembang, dan berkontribusi." },
          { t: "Membangun dengan Tujuan", d: "Saya percaya pada menciptakan hal-hal yang menyelesaikan masalah, memberi nilai, dan membawa perbedaan yang berarti." }
        ]
      },
      what: {
        eyebrow: "04 — Yang Saya Kerjakan",
        title: "Tiga Pilar. Satu Arah.",
        sub: "Pekerjaan dan minat saya terhubung melalui tiga pilar utama.",
        pillars: [
          { k: "Educator", tag: "Berbagi Pengetahuan. Menciptakan Peluang.",
            d: "Saya bersemangat pada pendidikan, pengajaran, dan membantu orang mengakses pengetahuan serta mengembangkan potensinya.",
            items: ["Fasilitasi pengajaran dan pembelajaran.", "Pengembangan konten edukasi.", "Pengembangan sumber belajar.", "Menjajaki solusi pendidikan yang mudah diakses.", "Mendukung inisiatif pendidikan di komunitas yang kurang terlayani."] },
          { k: "Thinker", tag: "Menjelajahi Ide. Menantang Sudut Pandang.",
            d: "Saya senang menjelajahi ide, menganalisis fenomena sosial, mempertanyakan asumsi, dan mengembangkan sudut pandang yang mendorong orang berpikir berbeda.",
            items: ["Berpikir kritis dan analisis.", "Pendidikan dan isu sosial.", "Menulis dan membuat konten.", "Pengembangan pemuda.", "Riset dan penjelajahan ide."] },
          { k: "Builder", tag: "Mengubah Ide Menjadi Nyata.",
            d: "Saya senang mengubah ide menjadi proyek praktis, produk digital, dan inisiatif.",
            items: ["Pengembangan produk digital.", "Pengembangan proyek dan inisiatif.", "Menjajaki alat AI dan teknologi.", "Kewirausahaan digital.", "Membangun solusi praktis."] }
        ]
      },
      projects: {
        eyebrow: "05 — Proyek & Inisiatif",
        title: "Ide yang Layak Dibangun. Proyek yang Layak Tumbuh.",
        sub: "Saya percaya ide yang bermakna tidak boleh berhenti sebagai ide. Ia layak dijelajahi, diuji, dan dikembangkan menjadi sesuatu yang berguna. Berikut beberapa inisiatif yang sedang saya bangun.",
        mentawai: {
          name: "Mentawai Project", tags: "Pendidikan · Pengembangan Pemuda · Dampak Sosial",
          d1: "Inisiatif pendidikan dan pemuda yang berbasis di Kepulauan Mentawai, Sumatra Barat.",
          d2: "Mentawai Project berupaya mendukung anak muda melalui kesempatan pendidikan, akses pengetahuan, dan inisiatif berbasis komunitas. Fokusnya membantu anak muda menemukan peluang, mengembangkan potensi, dan mengambil langkah berarti menuju masa depan mereka.",
          items: [
            { t: "Kakak Asuh", d: "Inisiatif pendampingan yang menghubungkan mahasiswa dengan siswa yang lebih muda untuk membantu mereka menavigasi jalur pendidikannya." },
            { t: "Library 30 Menit", d: "Inisiatif bacaan digital yang menyediakan sumber belajar praktis dan mudah diakses untuk anak muda." },
            { t: "Pengembangan Pemuda", d: "Menjajaki kegiatan edukatif, kesempatan berbagi pengetahuan, dan inisiatif yang mendukung pertumbuhan anak muda." }
          ],
          focus: "Pengembangan Inisiatif · Program Pendidikan · Pengembangan Proyek"
        },
        zto: {
          name: "ZERO TO ONE", tags: "Produk Digital · Teknologi · Kewirausahaan",
          d1: "ZERO TO ONE adalah bisnis digital yang berfokus menyediakan alat, aplikasi, dan produk digital yang membantu orang belajar, bekerja, dan berkembang.",
          d2: "Dibangun di atas gagasan bahwa kemajuan dimulai dari langkah pertama, ZERO TO ONE ingin membuat solusi digital yang berguna lebih mudah diakses.",
          dir: ["Produk dan alat digital.", "Solusi produktivitas berbasis AI.", "Aplikasi dan layanan digital.", "Membangun ekosistem produk digital."],
          philo: "Dari Nol ke Satu. Dari Kemungkinan ke Kemajuan.",
          tagline: "Your Digital Tools, One Step Ahead."
        }
      },
      products: {
        eyebrow: "06 — Produk yang Saya Bangun",
        title: "Mengubah Ide Menjadi Solusi Digital.",
        sub: "Saya menjelajahi teknologi dan alat digital untuk membuat produk praktis yang mendukung pendidikan, produktivitas, dan aktivitas sehari-hari.",
        items: [
          { n: "Aplikasi Guru YTP", tags: "Teknologi Pendidikan · Aplikasi Web",
            d: "Aplikasi berbasis web yang dikembangkan untuk mendukung guru dan kegiatan pembelajarannya. Aplikasi ini bagian dari eksplorasi saya tentang bagaimana teknologi dapat membuat alur kerja pendidikan lebih mudah diakses dan praktis.",
            link: "guru", label: "Buka aplikasi" },
          { n: "ZERO TO ONE Catalog", tags: "Perdagangan Digital · Etalase Produk",
            d: "Katalog produk digital untuk memperkenalkan produk, menata informasi, dan memudahkan pelanggan menjelajahi solusi digital yang tersedia.",
            link: "catalog", label: "Buka katalog" },
          { n: "Library 30 Menit", tags: "Pembelajaran Digital · Sumber Edukasi",
            d: "Inisiatif sumber belajar yang membuat pengetahuan praktis lebih mudah diakses lewat bahan bacaan digital yang singkat dan ramah. Dikembangkan sebagai bagian dari inisiatif edukasi Mentawai Project.",
            link: "mentawai", label: "Lihat Mentawai Project" }
        ]
      },
      works: {
        eyebrow: "07 — Karya Pilihan",
        title: "Di Balik Setiap Proyek, Ada Proses.",
        sub: "Nilai membangun sesuatu bukan hanya pada hasil akhir, tetapi juga pada proses memahami masalah, menjajaki kemungkinan, dan mengembangkan solusi. Setiap proyek adalah kesempatan untuk belajar, bereksperimen, dan menciptakan sesuatu yang berguna.",
        steps: [
          { k: "Identifikasi", d: "Pahami masalahnya." },
          { k: "Jelajahi", d: "Riset dan kembangkan ide." },
          { k: "Rancang", d: "Susun solusi yang praktis." },
          { k: "Bangun", d: "Wujudkan ide menjadi nyata." },
          { k: "Tingkatkan", d: "Belajar dari umpan balik dan terus berkembang." }
        ],
        casesTitle: "Sekilas proyek",
        cases: [
          { n: "Mentawai Project", tag: "Pendidikan · Pengembangan Pemuda",
            goal: "Membantu anak muda menemukan peluang, mengembangkan potensi, dan mengambil langkah berarti menuju masa depan mereka.",
            built: "Inisiatif pendidikan dan pemuda di Kepulauan Mentawai, dengan Kakak Asuh (pendampingan), Library 30 Menit (bacaan digital), dan kegiatan pengembangan pemuda.",
            role: "Pengembangan Inisiatif · Program Pendidikan · Pengembangan Proyek", link: "mentawai", label: "Buka Instagram" },
          { n: "Aplikasi Guru YTP", tag: "Teknologi Pendidikan · Aplikasi Web",
            goal: "Mendukung guru dan kegiatan pembelajarannya, serta menjajaki bagaimana teknologi membuat alur kerja pendidikan lebih mudah diakses dan praktis.",
            built: "Aplikasi berbasis web untuk guru.",
            role: "Pengembangan produk digital", link: "guru", label: "Buka aplikasi" },
          { n: "ZERO TO ONE Catalog", tag: "Perdagangan Digital · Etalase",
            goal: "Memperkenalkan produk, menata informasi, dan memudahkan pelanggan menjelajahi solusi digital yang tersedia.",
            built: "Situs katalog produk digital untuk ZERO TO ONE.",
            role: "Pengembangan produk digital", link: "catalog", label: "Buka katalog" }
        ]
      },
      ideas: {
        eyebrow: "08 — Ide & Perspektif",
        title: "Berpikir Melampaui yang Sudah Kita Tahu.",
        sub: "Saya senang menjelajahi ide dan berbagi sudut pandang tentang hal-hal yang terjadi di sekitar kita. Lewat tulisan dan konten, saya ingin mendorong orang untuk bertanya, merenung, dan melihat situasi yang akrab dari sudut pandang berbeda.",
        topicsTitle: "Topik yang Saya Jelajahi",
        topics: [
          { k: "Pendidikan dan Pengetahuan", q: "Siapa yang bisa mengakses pengetahuan, dan apa yang menghalanginya?" },
          { k: "Pemuda dan Pengembangan Diri", q: "Apa yang dibutuhkan anak muda untuk mengambil langkah pertama?" },
          { k: "Berpikir Kritis", q: "Asumsi mana yang kita terima tanpa bertanya mengapa?" },
          { k: "Fenomena Sosial", q: "Apa yang tampak biasa di sekitar kita tapi layak dilihat lagi?" },
          { k: "Teknologi dan Peluang Digital", q: "Bagaimana teknologi bisa membuka pintu, bukan memperlebar jarak?" },
          { k: "Kisah dan Realitas dari Komunitas Terpencil", q: "Apa yang tidak ada di buku pelajaran tentang hidup jauh dari kota?" }
        ],
        goal: "Tujuan saya bukan sekadar membagikan opini, tetapi mendorong pertanyaan yang lebih baik, pemikiran yang lebih dalam, dan tindakan yang bermakna."
      },
      journey: {
        eyebrow: "09 — Perjalanan & Pengalaman",
        title: "Masih Belajar. Masih Bertumbuh. Masih Membangun.",
        sub: "Perjalanan saya adalah proses yang terus berjalan: belajar, mengajar, bereksperimen, dan berkarya.",
        items: [
          { k: "Pendidikan", d: "Pendidikan Matematika — perjalanan akademik yang didukung beasiswa Tangan Pengharapan." },
          { k: "Pengalaman Mengajar", d: "Terlibat dalam kegiatan mengajar dan pendidikan di komunitas terpencil." },
          { k: "Inisiatif Komunitas", d: "Mengembangkan Mentawai Project untuk menjajaki peluang pendidikan dan pengembangan pemuda." },
          { k: "Kewirausahaan Digital", d: "Membangun ZERO TO ONE dan menjajaki peluang di produk digital dan teknologi." },
          { k: "Pengembangan Berkelanjutan", d: "Menjelajahi ide, mengasah keterampilan, bereksperimen dengan teknologi, dan mengembangkan proyek yang bermakna." }
        ]
      },
      teaching: { eyebrow: "Mengajar", title: "Tempat Ide Bertemu Ruang Kelas." },
      connect: {
        eyebrow: "10 — Mari Terhubung",
        title: "Mari Membangun Sesuatu yang Bermakna.",
        paras: [
          "Saya percaya peluang besar sering dimulai dari percakapan, ide yang dibagikan, dan orang-orang yang mau membangun bersama.",
          "Saya terbuka untuk terhubung dengan individu, pendidik, pelajar, komunitas, organisasi, dan sesama builder yang tertarik pada pendidikan, teknologi, ide, dan inisiatif bermakna.",
          "Mau membahas ide, menjajaki kolaborasi, atau sekadar bertukar sudut pandang, saya senang terhubung. Mari belajar, berpikir, dan membangun bersama."
        ]
      },
      footer: { end: "Tetap Penasaran. Terus Belajar. Bangun Sesuatu yang Bermakna.", rights: "Hak cipta dilindungi." }
    }
  }
};
