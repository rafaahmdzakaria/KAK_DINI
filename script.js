/* ===== UBAH ISINYA DI SINI ===== */
const CONFIG = {
  nama: "Dini Hayyifatul Hidayah",
  foto: [
    [
      "Awal Cerita",
      "inget nggaa dinn? semuanya berawal dari sini, yang awalnya ngga kenal satu sama lain, masih malu malu buat ngajak ngomong wkwk. ngga kerasa yaa udah sampai di detik ini, yang awalnya ngga kenal, sekarang udah jadi temen baik. semoga kita bisa terus jadi temen baik ya dinn.",
    ],
    [
      "Senyum Favorit",
      "senyumm yang bisa meluruhkann hari yang beratt menjadii selayaknyaa abu yang ditiup angin, tetaplah mekar seperti bunga dinn, kalau kamu layu kamu tetaplah menjadi bunga.",
    ],
    [
      "Melepas Tegang",
      "waktuu ini kita semua pusing pusing barengg, deg deg ann tapi pas kita semua keluar dari kelas rasaa nya kayak lega gitu untungnyaa kita bisa ngelewatin walaupun remidi satu angkatan.",
    ],
    ["Kata-Kata Hari Ini", "kalo aku tu yaa, orangnya selalu bahagia tapi kalo tanpa kalian aku tak bisa bahagia."],
    [
      "Rintik Hujan",
      "kamuu ingat ga dinn? dari foto ini yang keliatan nya sederhana ternyata banyak kenangan yang tersimpan,seneng rasa nyaa bisa hujan hujan an seru seru an bareng kalian, yang sama sama jagain tenda biar ga terbang kaloo di ingat ingat seruu jugaa yaa, semoga dari foto ini ga cumaa jadii kenangan yaa dinn? .",
    ],
    [
      "Bim Salabim",
      "kamuu punya cara sendirii membuatt hari biasa terasa lebih berwarna, bahkan lewat hal-hal paling sederhanaa.",
    ],
    [
      "Keliling Dunia",
      "padahal kita cuma mau ngopi doang tapi direlain sampai keliling jember dulu karena bingung mau kemana, seruu banget night ride bareng kaliann. nyantai barengg, nyanyi barengg seruu dah pokoknyaa",
    ],
    ["Di Balik Layar Lebar", "adaa raut wajah yang terlihat bahagiaa, hati yang selalu mengucap 'when ya' dan pipi yang entah kenapa blush on dengann sendirinyaa. 3726 MDPL, film pertama yang kita tonton bareng'."],
    ["Papuma Plan", "widihhh jadii sekretaris niee."],
    ["Self Love", "KAKKK DINIII-! JANGANN LUPAA SAMAA ADIKMUU YAA!."],
  ],
  lagu: "lagu.mp3",
  kenangan: [
    [
      "Pertama kenal",
      "kita kenal semua waktu event bakar' di rumah lelin, dari senam bareng itu sih yang bikin kita makin akrab.",
    ],
    [
      "Hari paling seru",
      "dimana aku kumpul bareng sama kalian itu hari yang paling seru dan yang paling bikin aku selalu di peluk hangat sama kalian.",
    ],
    [
      "Hal yang selalu ada",
      "terimakasih karena kalian semua selalu ada untuk aku dan jadi keluarga ku yang baru, sehat-sehat ya kalian semuanya.",
    ],
  ],
  surat:
    "Hai, Kak Dini Hayyifatul Hidayah.\n\nSelamat ulang tahun. Terima kasih... terimakasih sudah dekat, dan terimakasih sudah menjadikan hari-hari terasa istimewa. tentang perayaan merayakan usia yang bertambah, langkah yang terus berjalan, dan diri yang terus belajar tumbuh\n\nSemoga kamu selalu hidup di tempat yang menghargaimu, dimudahkan semua urusannya, dan selalu punya alasan untuk selalu bersama dengan kita. setiap momen-momen sederhana yang membuat hidup terasa penuh, karena tidak semua hal besar datang dengan gemuruh, kadang hal hadir lewat hari-hari kecil yang tetap layak dirayakan dan dikenang\n\nDari kita, yang senang kamu ada, hadir, dan lahir di dunia ini.",
};
/* =============================== */
const $ = (s) => document.querySelector(s),
  calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
$("#brand").textContent = "Ulang Tahun " + CONFIG.nama;
$("#hero").textContent = CONFIG.nama;
CONFIG.kenangan.forEach(([t, d]) => {
  const a = document.createElement("article");
  a.className = "memory reveal";
  a.innerHTML = "<h3></h3><p></p>";
  a.children[0].textContent = t;
  a.children[1].textContent = d;
  $("#mem").append(a);
});

const photos = [];
CONFIG.foto.forEach(([judul, deskripsi], i) => {
  const b = document.createElement("button");
  b.className = "photo";
  b.style.cssText = `--r:${((i * 37) % 9) - 4}deg;--d:-${(i * 0.7) % 6}s;--a:${(i * 47) % 360}deg`;
  b.innerHTML = '<span class="pic"></span><small></small>';
  b.lastChild.textContent = judul;
  const p = { el: b.firstChild, judul, deskripsi, src: null };
  photos.push(p);
  const img = new Image();
  img.onload = () => {
    p.src = img.src;
    p.el.style.backgroundImage = `url("${img.src}")`;
  };
  img.src = `foto/${i + 1}.jpg`;
  b.onclick = () => show(i);
  $("#grid").append(b);
});
let cur = 0;
function show(i) {
  cur = (i + photos.length) % photos.length;
  const p = photos[cur],
    v = $("#lbpic");
  v.style.backgroundImage = p.src
    ? `url("${p.src}")`
    : getComputedStyle(p.el).backgroundImage;
  v.style.backgroundSize = p.src ? "contain" : "cover";
  v.style.backgroundPosition = "center";
  v.style.backgroundRepeat = "no-repeat";
  $("#lbnum").textContent = `Foto ${cur + 1} dari ${photos.length}`;
  $("#lbtitle").textContent = p.judul;
  $("#lbdesc").textContent = p.deskripsi;
  $("#lb").hidden = false;
  $("#lb").scrollTop = 0;
  document.body.style.overflow = "hidden";
}
function tutup() {
  $("#lb").hidden = true;
  document.body.style.overflow = "";
}
$("#prev").onclick = () => show(cur - 1);
$("#next").onclick = () => show(cur + 1);
$("#close").onclick = tutup;
addEventListener("keydown", (e) => {
  if ($("#lb").hidden) return;
  if (e.key === "Escape") tutup();
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});
let sx = 0;
$("#lb").addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), {
  passive: true,
});
$("#lb").addEventListener("touchend", (e) => {
  const d = e.changedTouches[0].clientX - sx;
  if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1));
});

const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll("h2,.memory").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        document
          .querySelectorAll("nav a")
          .forEach((a) =>
            a.classList.toggle("on", a.hash === "#" + e.target.id),
          );
    }),
  { rootMargin: "-45% 0px -50% 0px" },
);
document.querySelectorAll("section").forEach((s) => spy.observe(s));

$("#env").onclick = () => {
  const p = $("#paper");
  $("#env").hidden = true;
  p.hidden = false;
  if (calm) {
    p.textContent = CONFIG.surat;
    return;
  }
  let n = 0;
  const t = setInterval(() => {
    p.textContent = CONFIG.surat.slice(0, ++n);
    if (n >= CONFIG.surat.length) clearInterval(t);
  }, 32);
};

/* laut: gelembung dan ombak */
const sea = $("#sea"),
  sc = sea.getContext("2d"),
  fx = $("#fx"),
  fc = fx.getContext("2d");
let W,
  H,
  bits = [];
function size() {
  W = sea.width = fx.width = innerWidth;
  H = sea.height = fx.height = innerHeight;
}
size();
addEventListener("resize", size);
const bubbles = Array.from({ length: 70 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: 1 + Math.random() * 4,
  s: 0.0003 + Math.random() * 0.001,
}));
function confetti() {
  if (calm) return;
  for (let i = 0; i < 180; i++)
    bits.push({
      x: W / 2,
      y: H * 0.6,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 18 - 3,
      c: ["#ffd77a", "#c99bff", "#ff9fd2", "#fbf6ff"][i % 4],
      a: Math.random() * 6,
    });
}
function frame(t) {
  const g = sc.createLinearGradient(0, 0, 0, H),
    d = Math.min(1, scrollY / (document.body.scrollHeight - H || 1));
  g.addColorStop(0, `hsl(265 60% ${30 - d * 20}%)`);
  g.addColorStop(1, "#160a2e");
  sc.fillStyle = g;
  sc.fillRect(0, 0, W, H);
  sc.fillStyle = "rgba(251,246,255,.35)";
  bubbles.forEach((b) => {
    if (!calm) b.y -= b.s;
    if (b.y < 0) b.y = 1;
    sc.beginPath();
    sc.arc(b.x * W + Math.sin(t / 900 + b.r * 9) * 10, b.y * H, b.r, 0, 7);
    sc.fill();
  });
  for (let k = 0; k < 3; k++) {
    sc.fillStyle = `rgba(${120 + k * 30},80,200,.16)`;
    sc.beginPath();
    sc.moveTo(0, H);
    for (let x = 0; x <= W + 20; x += 20)
      sc.lineTo(
        x,
        H -
          90 +
          k * 24 +
          Math.sin(x / (140 + k * 50) + (calm ? 0 : t / (700 + k * 250))) * 20,
      );
    sc.lineTo(W, H);
    sc.fill();
  }
  fc.clearRect(0, 0, W, H);
  bits = bits.filter((p) => p.y < H + 20);
  bits.forEach((p) => {
    p.vy += 0.35;
    p.vx *= 0.98;
    p.vy *= 0.98;
    p.x += p.vx;
    p.y += p.vy;
    p.a += 0.2;
    fc.save();
    fc.translate(p.x, p.y);
    fc.rotate(p.a);
    fc.fillStyle = p.c;
    fc.fillRect(-5, -3, 10, 6);
    fc.restore();
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* piringan hitam: jarum menempel dulu, baru lagu berbunyi */
const song = new Audio(CONFIG.lagu);
song.loop = true;
const NOTES = [
  [392, 0.75],
  [392, 0.25],
  [440, 1],
  [392, 1],
  [523, 1],
  [494, 2],
  [392, 0.75],
  [392, 0.25],
  [440, 1],
  [392, 1],
  [587, 1],
  [523, 2],
  [392, 0.75],
  [392, 0.25],
  [784, 1],
  [659, 1],
  [523, 1],
  [494, 1],
  [440, 2],
  [698, 0.75],
  [698, 0.25],
  [659, 1],
  [523, 1],
  [587, 1],
  [523, 2],
];
const JEDA = 900; // lama jarum bergerak (ms), sama dengan animasi armOn
let on = false,
  ac = null,
  timer,
  land,
  posisi = 0,
  sesi = 0,
  pakaiKotak = false;
const Ctx = window.AudioContext || window.webkitAudioContext;

// musik kotak, dipakai kalau lagu.mp3 tidak ada
function kotak() {
  let at = ac.currentTime + Math.max(0.05, JEDA / 1000);
  const loop = () => {
    NOTES.forEach(([f, d]) => {
      const o = ac.createOscillator(),
        v = ac.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      v.gain.setValueAtTime(0.18, at);
      v.gain.exponentialRampToValueAtTime(0.001, at + d * 0.5 + 0.2);
      o.connect(v).connect(ac.destination);
      o.start(at);
      o.stop(at + d * 0.5 + 0.25);
      at += d * 0.5;
    });
    at += 1;
    timer = setTimeout(loop, (at - ac.currentTime - 0.3) * 1000);
  };
  loop();
}

$("#music").onclick = () => {
  on = !on;
  const id = ++sesi,
    b = $("#music");
  b.classList.toggle("play", on);
  b.classList.toggle("stop", !on);
  b.setAttribute("aria-pressed", on);
  b.setAttribute("aria-label", on ? "Jeda lagu" : "Putar lagu");
  clearTimeout(timer);
  clearTimeout(land);
  if (ac) {
    ac.close();
    ac = null;
  }
  if (!on) {
    if (!song.paused && !song.muted) posisi = song.currentTime;
    song.pause();
    return;
  }
  ac = new Ctx();
  if (pakaiKotak) return kotak();
  song.muted = true; // mulai senyap supaya diizinkan HP
  song
    .play()
    .then(() => {
      if (id !== sesi) return;
      land = setTimeout(() => {
        song.currentTime = posisi;
        song.muted = false;
      }, JEDA);
    })
    .catch((e) => {
      if (id !== sesi || e.name === "AbortError") return;
      pakaiKotak = true;
      kotak();
    });
};

// putaran piringan: pelan-pelan melaju dan pelan-pelan berhenti (33 rpm)
let sudut = 0,
  laju = 0,
  lalu = 0,
  mulaiPutar = 0;
function putar(t) {
  const dt = Math.min(0.05, (t - lalu) / 1000);
  lalu = t;
  if (!on) mulaiPutar = 0;
  else if (!mulaiPutar) mulaiPutar = t + 300;
  const target = on && t > mulaiPutar && !calm ? 200 : 0;
  laju += (target - laju) * Math.min(1, dt * 2.5);
  sudut = (sudut + laju * dt) % 360;
  $("#disc").style.transform = `rotate(${sudut}deg)`;
  requestAnimationFrame(putar);
}
requestAnimationFrame(putar);

$("#blow").onclick = () => {
  const off = $("#cake").classList.toggle("out");
  $("#blow").textContent = off ? "Nyalakan lagi" : "Tiup lilin";
  $("#cakemsg").textContent = off
    ? "Yeay! Semoga permintaanmu terkabul."
    : "Pejamkan mata, ucapkan dalam hati, lalu tiup lilinnya.";
  if (off) confetti();
};
$("#wish").onsubmit = (e) => {
  e.preventDefault();
  const l = document.createElement("div");
  l.className = "lantern";
  l.textContent = $("#wishtext").value;
  l.style.left = 5 + Math.random() * 50 + "%";
  document.body.append(l);
  setTimeout(() => l.remove(), calm ? 3000 : 9000);
  if (calm) l.style.bottom = "40%";
  e.target.reset();
};
