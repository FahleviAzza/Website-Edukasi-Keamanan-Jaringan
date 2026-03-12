/* ═══ MODE TOGGLE ═══ */
function setMode(m) {
  const ig = document.getElementById('view-infografis');
  const ws = document.getElementById('view-website');
  const nl = document.getElementById('navLinks');
  const bIG = document.getElementById('btnIG');
  const bWS = document.getElementById('btnWS');
  if (m === 'ig') {
    ig.style.display = 'flex'; ws.style.display = 'none';
    nl.style.display = 'none';
    bIG.classList.add('active'); bWS.classList.remove('active');
  } else {
    ig.style.display = 'none'; ws.style.display = 'block';
    nl.style.display = 'flex';
    bWS.classList.add('active'); bIG.classList.remove('active');
    initBars(); initReveal();
  }
}

/* ═══ SCROLL REVEAL ═══ */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ═══ BARS ANIMATION ═══ */
function initBars() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.bar-fill').forEach(b => {
          b.style.width = b.dataset.w;
        });
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.wcard').forEach(el => obs.observe(el));
}

/* ═══ QUIZ DATA ═══ */
const Qs = [
  {
    q: "Apa itu Phishing?",
    opts: [
      "Serangan yang membuat website tidak bisa diakses",
      "Virus yang mengunci semua file di komputer",
      "Penipuan lewat pesan/email palsu untuk mencuri kata sandi",
      "Penyadapan koneksi WiFi di tempat umum"
    ],
    ans: 2,
    ok: "✅ Betul! Phishing adalah penipuan menggunakan pesan atau email palsu yang menyamar sebagai institusi resmi untuk mencuri data login dan informasi keuangan korban.",
    no: "❌ Kurang tepat. Phishing adalah penipuan lewat pesan/email palsu yang menyamar sebagai instansi resmi untuk mencuri kata sandi atau data kartu kredit."
  },
  {
    q: "Apa yang harus dilakukan jika ingin transaksi perbankan di kafe?",
    opts: [
      "Langsung saja, WiFi kafe pasti aman",
      "Gunakan VPN agar koneksi kamu terenkripsi",
      "Matikan WiFi dan pakai data seluler",
      "B dan C keduanya benar — keduanya lebih aman"
    ],
    ans: 3,
    ok: "✅ Tepat! Cara terbaik adalah menggunakan data seluler atau jika terpaksa pakai WiFi publik, gunakan VPN untuk mengenkripsi koneksimu.",
    no: "❌ Kurang tepat. Cara paling aman adalah tidak menggunakan WiFi publik untuk transaksi sensitif. Bisa juga pakai VPN jika terpaksa atau langsung matikan WiFi dan pakai data seluler."
  },
  {
    q: "Apa dampak POSITIF utama perkembangan AI di dunia kerja?",
    opts: [
      "AI membuat internet jadi lebih lambat",
      "Semua pekerjaan manusia langsung diganti AI",
      "Muncul profesi-profesi baru di bidang digital",
      "AI tidak bisa digunakan oleh pelajar SMK"
    ],
    ans: 2,
    ok: "✅ Benar! Selain mengotomasi pekerjaan lama, AI juga menciptakan 97 juta pekerjaan baru yang membutuhkan keahlian digital seperti coding, analisis data, dan keamanan siber.",
    no: "❌ Kurang tepat. Dampak positif besar AI adalah munculnya 97 juta profesi baru di bidang digital yang sebelumnya tidak ada."
  },
  {
    q: "Aturan backup data '3-2-1' artinya apa?",
    opts: [
      "3 kata sandi, 2 akun, 1 email",
      "Backup setiap 3 hari, 2 minggu, dan 1 bulan",
      "3 salinan data, di 2 tempat berbeda, 1 di lokasi terpisah (cloud)",
      "3 aplikasi, 2 komputer, 1 flashdisk"
    ],
    ans: 2,
    ok: "✅ Tepat! Aturan 3-2-1: buat 3 salinan data, simpan di 2 jenis media berbeda, dan pastikan 1 salinan ada di lokasi terpisah seperti cloud. Ini melindungi data dari ransomware dan kerusakan hardware.",
    no: "❌ Kurang tepat. Aturan 3-2-1 backup berarti: 3 salinan data, di 2 media berbeda, dan 1 salinan di lokasi terpisah seperti cloud."
  },
  {
    q: "Mengapa 95% kasus peretasan terjadi karena 'kesalahan manusia'?",
    opts: [
      "Karena manusia sengaja membantu peretas",
      "Karena manusia sering klik link berbahaya, pakai kata sandi lemah, atau tidak update aplikasi",
      "Karena antivirus selalu gagal melindungi",
      "Karena pemerintah tidak punya aturan keamanan siber"
    ],
    ans: 1,
    ok: "✅ Benar! Sebagian besar insiden siber terjadi karena perilaku manusia — asal klik link, memakai kata sandi yang mudah ditebak, tidak memperbarui software, atau tertipu phishing. Inilah kenapa edukasi digital sangat penting!",
    no: "❌ Kurang tepat. 95% kasus terjadi karena perilaku manusia sendiri — seperti asal klik link berbahaya, pakai kata sandi lemah, atau tidak pernah update aplikasi."
  }
];

let cur = 0, score = 0, answered = false;

function loadQ() {
  const q = Qs[cur];
  document.getElementById('qText').textContent = q.q;
  document.getElementById('qProg').textContent = `Soal ${cur + 1} dari ${Qs.length}`;
  document.getElementById('qFb').className = 'qfb';
  document.getElementById('qNext').style.display = 'none';
  answered = false;

  const wrap = document.getElementById('qOpts');
  wrap.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const b = document.createElement('button');
    b.className = 'qbtn';
    b.textContent = `${['A', 'B', 'C', 'D'][i]}. ${opt}`;
    b.onclick = () => answer(i, b);
    wrap.appendChild(b);
  });
}

function answer(idx, btn) {
  if (answered) return;
  answered = true;
  const q = Qs[cur];
  const fb = document.getElementById('qFb');
  const btns = document.querySelectorAll('.qbtn');
  if (idx === q.ans) {
    btn.classList.add('ok');
    fb.textContent = q.ok;
    fb.className = 'qfb show fok';
    score++;
  } else {
    btn.classList.add('no');
    btns[q.ans].classList.add('ok');
    fb.textContent = q.no;
    fb.className = 'qfb show fno';
  }
  document.getElementById('qNext').style.display = 'inline-block';
}

function nextQ() {
  cur++;
  if (cur < Qs.length) {
    loadQ();
  } else {
    document.getElementById('quizBox').style.display = 'none';
    const rb = document.getElementById('resBox');
    rb.style.display = 'block';
    document.getElementById('resScore').textContent = `${score} / ${Qs.length}`;
    const p = score / Qs.length;
    if (p === 1) {
      document.getElementById('resEm').textContent = '🏆';
      document.getElementById('resTitle').textContent = 'Luar Biasa!';
      document.getElementById('resDesc').textContent = 'Sempurna! Kamu sudah sangat siap menghadapi tantangan keamanan digital di era Industri 4.0. Jangan lupa bagikan ilmu ini ke teman-temanmu!';
    } else if (p >= 0.6) {
      document.getElementById('resEm').textContent = '👍';
      document.getElementById('resTitle').textContent = 'Bagus Sekali!';
      document.getElementById('resDesc').textContent = 'Pemahaman kamu sudah baik! Baca kembali bagian yang masih kurang untuk menjadi lebih siap menghadapi ancaman digital.';
    } else {
      document.getElementById('resEm').textContent = '📚';
      document.getElementById('resTitle').textContent = 'Ayo Belajar Lagi!';
      document.getElementById('resDesc').textContent = 'Masih banyak yang perlu dipelajari. Baca ulang semua modul di atas, lalu coba lagi. Kamu pasti bisa!';
    }
  }
}

function restartQ() {
  cur = 0; score = 0; answered = false;
  document.getElementById('quizBox').style.display = 'block';
  document.getElementById('resBox').style.display = 'none';
  loadQ();
}

// Init quiz on load
loadQ();
