import { useState } from 'react';

function Salam() {
  return <h4 className="demo-salam">Halo, selamat belajar React!</h4>;
}

export function DemoKomponen() {
  return (
    <div>
      <Salam />
      <Salam />
    </div>
  );
}

function KartuSiswa({ nama, kelas }) {
  return (
    <div className="kartu-siswa">
      <div className="avatar">{nama.charAt(0).toUpperCase() || '?'}</div>
      <div>
        <strong>{nama || 'Tanpa nama'}</strong>
        <p>Kelas {kelas || '-'}</p>
      </div>
    </div>
  );
}

export function DemoProps() {
  const [nama, setNama] = useState('Budi');
  const [kelas, setKelas] = useState('8A');
  return (
    <div>
      <div className="form-baris">
        <label>
          nama
          <input value={nama} onChange={(e) => setNama(e.target.value)} />
        </label>
        <label>
          kelas
          <input value={kelas} onChange={(e) => setKelas(e.target.value)} />
        </label>
      </div>
      <KartuSiswa nama={nama} kelas={kelas} />
    </div>
  );
}

export function DemoState() {
  const [angka, setAngka] = useState(0);
  return (
    <div className="penghitung">
      <p className="angka" data-testid="angka">
        {angka}
      </p>
      <div className="tombol-grup">
        <button onClick={() => setAngka(angka - 1)}>-1</button>
        <button onClick={() => setAngka(0)} className="sekunder">
          Reset
        </button>
        <button onClick={() => setAngka(angka + 1)}>+1</button>
      </div>
    </div>
  );
}

export function DemoEvent() {
  const [nama, setNama] = useState('');
  return (
    <div>
      <input
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        placeholder="Ketik namamu"
        aria-label="Nama"
      />
      <p className="sapaan">Halo, {nama || '...'}!</p>
    </div>
  );
}

export function DemoKondisional() {
  const [masuk, setMasuk] = useState(false);
  return (
    <div>
      {masuk ? (
        <p className="pesan sukses">Selamat datang kembali!</p>
      ) : (
        <p className="pesan">Silakan masuk.</p>
      )}
      <button onClick={() => setMasuk(!masuk)}>{masuk ? 'Keluar' : 'Masuk'}</button>
    </div>
  );
}

export function DemoList() {
  const [tugas, setTugas] = useState([
    { id: 1, teks: 'Belajar komponen', selesai: true },
    { id: 2, teks: 'Belajar state', selesai: false },
  ]);
  const [baru, setBaru] = useState('');

  const tambah = (e) => {
    e.preventDefault();
    if (!baru.trim()) return;
    setTugas([...tugas, { id: Date.now(), teks: baru.trim(), selesai: false }]);
    setBaru('');
  };

  const toggle = (id) =>
    setTugas(tugas.map((t) => (t.id === id ? { ...t, selesai: !t.selesai } : t)));

  const hapus = (id) => setTugas(tugas.filter((t) => t.id !== id));

  return (
    <div>
      <form onSubmit={tambah} className="form-baris">
        <input
          value={baru}
          onChange={(e) => setBaru(e.target.value)}
          placeholder="Tugas baru"
          aria-label="Tugas baru"
        />
        <button type="submit">Tambah</button>
      </form>
      <ul className="daftar-tugas">
        {tugas.map((t) => (
          <li key={t.id} className={t.selesai ? 'selesai' : ''}>
            <label>
              <input type="checkbox" checked={t.selesai} onChange={() => toggle(t.id)} />
              {t.teks}
            </label>
            <button className="hapus" onClick={() => hapus(t.id)} aria-label={`Hapus ${t.teks}`}>
              ×
            </button>
          </li>
        ))}
      </ul>
      {tugas.length === 0 && <p className="pesan">Belum ada tugas.</p>}
    </div>
  );
}
