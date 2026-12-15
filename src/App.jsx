import './App.css';
import materi from './data/materi';
import Pelajaran from './components/Pelajaran';
import Kuis from './components/Kuis';

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a href="#beranda" className="brand">
          <span className="logo">⚛</span> Belajar React
        </a>
        <nav>
          <a href="#materi">Materi</a>
          <a href="#kuis">Kuis</a>
        </nav>
      </header>

      <section id="beranda" className="hero">
        <h1>Belajar React dari Nol</h1>
        <p>
          Pelajari konsep dasar React langkah demi langkah, lengkap dengan contoh kode dan
          demo interaktif yang bisa langsung kamu coba.
        </p>
        <a href="#materi" className="cta">
          Mulai Belajar
        </a>
      </section>

      <main id="materi" className="konten">
        <aside className="sidebar">
          <h3>Daftar Materi</h3>
          <ol>
            {materi.map((m) => (
              <li key={m.id}>
                <a href={`#${m.id}`}>
                  <strong>{m.judul}</strong>
                  <span>{m.ringkas}</span>
                </a>
              </li>
            ))}
            <li>
              <a href="#kuis">
                <strong>Kuis</strong>
                <span>Uji pemahamanmu.</span>
              </a>
            </li>
          </ol>
        </aside>
        <div className="isi">
          {materi.map((m, i) => (
            <Pelajaran key={m.id} nomor={i + 1} item={m} />
          ))}
          <Kuis />
        </div>
      </main>

      <footer className="footer">
        <p>
          Dibuat dengan React &amp; Vite · Pelajari lebih lanjut di{' '}
          <a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer">
            react.dev
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
