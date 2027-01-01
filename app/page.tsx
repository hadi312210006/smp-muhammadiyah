
const keunggulan = [
  {
    icon: "📖",
    title: "Ilmu Pengetahuan",
    desc: "Mengembangkan kemampuan akademik dan wawasan siswa."
  },
  {
    icon: "🕌",
    title: "Pendidikan Islami",
    desc: "Membiasakan nilai-nilai Islam dalam kehidupan sehari-hari."
  },
  {
    icon: "🏆",
    title: "Prestasi dan Karakter",
    desc: "Membentuk generasi disiplin, mandiri, dan berprestasi."
  }
];

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="brand">
          <div className="logo">M</div>
          <div>
            <h3>SMP MUHAMMADIYAH 1 SUKAU</h3>
            <span>SEKOLAH ISLAMI DAN BERKEMAJUAN</span>
          </div>
        </a>

        <div className="nav-links">
          <a href="#">Beranda</a>
          <a href="#profil">Profil</a>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#informasi">PPDB</a>
          <a href="#lokasi">Lokasi</a>
        </div>

        <a href="#pendaftaran" className="nav-button">
          Daftar Sekarang ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="arabic">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          <div className="hero-label">
            ✦ PENERIMAAN PESERTA DIDIK BARU
          </div>

          <h1>
            Mencetak Generasi
            <span> Islami, Cerdas</span>
            dan Berprestasi.
          </h1>

          <p>
            Mari bergabung bersama SMP Muhammadiyah 1 Sukau.
            Wujudkan masa depan gemilang melalui pendidikan
            yang berlandaskan ilmu pengetahuan dan nilai-nilai Islam.
          </p>

          <div className="hero-actions">
            <a href="#pendaftaran" className="primary-button">
              Mulai Pendaftaran →
            </a>
            <a href="#profil" className="secondary-button">
              Kenali Sekolah Kami
            </a>
          </div>

          <div className="hero-note">
            ✓ Berilmu &nbsp; ✓ Berakhlak &nbsp; ✓ Berkemajuan
          </div>
        </div>

        <div className="hero-bottom">
          <span>GENERASI ISLAMI • CERDAS • BERPRESTASI</span>
          <span>SMP MUHAMMADIYAH 1 SUKAU</span>
        </div>
      </section>

      {/* PROFIL */}
      <section className="profile-section" id="profil">
        <div className="profile-image">
          <img
            src="https://netizenku.com/assets/uploads/2025/10/e1cc5acf-eb33-4ff7-9580-d55f33823dac-scaled-800x360.jpeg"
            alt="Ilustrasi kegiatan pendidikan di sekolah"
          />
          <div className="image-caption">
            Pendidikan untuk masa depan generasi bangsa
          </div>
        </div>

        <div className="profile-text">
          <div className="section-tag">PROFIL SEKOLAH</div>
          <h2>
            Pendidikan Islami untuk
            <span> Generasi Masa Depan.</span>
          </h2>

          <p>
            Selamat datang di website Penerimaan Peserta Didik
            Baru SMP Muhammadiyah 1 Sukau. Kami mengajak
            putra-putri terbaik untuk tumbuh menjadi generasi
            yang berilmu, beriman, berakhlak mulia, dan
            memiliki semangat berkemajuan.
          </p>

          <a href="#informasi" className="text-link">
            Lihat Informasi PPDB →
          </a>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="feature-section" id="keunggulan">
        <div className="section-heading">
          <div className="section-tag">PENDIDIKAN BERKEMAJUAN</div>
          <h2>
            Membentuk Generasi
            <span> Unggul dan Islami.</span>
          </h2>
          <p>
            Pendidikan yang mengembangkan pengetahuan,
            karakter, dan nilai-nilai keislaman.
          </p>
        </div>

        <div className="feature-grid">
          {keunggulan.map((item, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="feature-number">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* INFORMASI PPDB */}
      <section className="information-section" id="informasi">
        <div className="information-content">
          <div className="section-tag light-tag">
            INFORMASI PPDB
          </div>

          <h2>
            Langkah Awal
            <br />
            Menuju Masa Depan.
          </h2>

          <p>
            Persiapkan putra-putri Anda untuk menjadi bagian
            dari keluarga besar SMP Muhammadiyah 1 Sukau.
            Silakan menghubungi pihak sekolah untuk mendapatkan
            informasi persyaratan dan jadwal pendaftaran.
          </p>

          <div className="info-list">
            <div>✓ Informasi persyaratan pendaftaran</div>
            <div>✓ Informasi jadwal penerimaan siswa baru</div>
            <div>✓ Informasi proses pendaftaran</div>
          </div>

          <a href="#pendaftaran" className="primary-button">
            Informasi Pendaftaran →
          </a>
        </div>
      </section>

      {/* AJAKAN PENDAFTARAN */}
      <section className="registration-section" id="pendaftaran">
        <div className="registration-box">
          <div className="arabic">
            رَبِّ زِدْنِي عِلْمًا
          </div>

          <div className="section-tag light-tag">
            PPDB SMP MUHAMMADIYAH 1 SUKAU
          </div>

          <h2>
            Mari Bergabung
            <br />
            Bersama Kami.
          </h2>

          <p>
            Jadilah bagian dari generasi yang beriman,
            berilmu, berakhlak mulia, dan berprestasi.
          </p>

          <a href="#lokasi" className="registration-button">
            Kunjungi Sekolah Kami ↗
          </a>
        </div>
      </section>

      {/* LOKASI DAN GOOGLE MAPS */}
      <section className="location-section" id="lokasi">
        <div className="location-heading">
          <div className="section-tag">TEMUKAN LOKASI KAMI</div>
          <h2>
            Lokasi <span>Sekolah Kami.</span>
          </h2>
          <p>
            Kami menantikan kedatangan calon peserta didik
            dan orang tua untuk mengenal sekolah kami.
          </p>
        </div>

        <div className="location-grid">
          <div className="location-info">
            <div className="location-icon">📍</div>
            <h3>SMP Muhammadiyah 1 Sukau</h3>

            <p>
              Negeri Ratu, Kecamatan Sukau,
              Kabupaten Lampung Barat, Lampung.
            </p>

            <div className="location-detail">
              <div>
                <span>🏫</span>
                <div>
                  <small>Nama Sekolah</small>
                  <strong>SMP Muhammadiyah 1 Sukau</strong>
                </div>
              </div>

              <div>
                <span>📋</span>
                <div>
                  <small>NPSN</small>
                  <strong>10803523</strong>
                </div>
              </div>

              <div>
                <span>📌</span>
                <div>
                  <small>Wilayah</small>
                  <strong>Lampung Barat, Lampung</strong>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=SMP+Muhammadiyah+1+Sukau+Lampung+Barat"
              target="_blank"
              rel="noopener noreferrer"
              className="direction-button"
            >
              Buka Google Maps ↗
            </a>
          </div>

          <div className="map-container">
            <iframe
              title="Peta SMP Muhammadiyah 1 Sukau"
              src="https://maps.google.com/maps?q=SMP%20Muhammadiyah%201%20Sukau%20Lampung%20Barat&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="kontak">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">M</div>
            <div>
              <h3>SMP MUHAMMADIYAH 1 SUKAU</h3>
              <p>Berilmu, Beriman, dan Berkemajuan.</p>
            </div>
          </div>

          <div className="footer-info">
            <h4>Alamat Sekolah</h4>
            <p>
              Negeri Ratu, Kecamatan Sukau,
              Kabupaten Lampung Barat, Lampung.
            </p>
          </div>

          <div className="footer-info">
            <h4>Navigasi</h4>
            <p><a href="#profil">Profil Sekolah</a></p>
            <p><a href="#informasi">Informasi PPDB</a></p>
            <p><a href="#lokasi">Lokasi Sekolah</a></p>
          </div>
        </div>

        <div className="copyright">
          © 2027 SMP Muhammadiyah 1 Sukau.
          Semua Hak Dilindungi.
        </div>
      </footer>
    </main>
  );
}
