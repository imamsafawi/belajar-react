import {
  DemoKomponen,
  DemoProps,
  DemoState,
  DemoEvent,
  DemoKondisional,
  DemoList,
} from '../components/Demos';

const materi = [
  {
    id: 'komponen',
    judul: 'Komponen',
    ringkas: 'Blok penyusun utama aplikasi React.',
    penjelasan: [
      'Komponen adalah fungsi JavaScript yang mengembalikan tampilan (JSX). Aplikasi React disusun dari banyak komponen kecil yang bisa dipakai ulang, seperti menyusun balok LEGO.',
      'Nama komponen selalu diawali huruf kapital, misalnya Salam atau KartuSiswa.',
    ],
    kode: `function Salam() {
  return <h2>Halo, selamat belajar React!</h2>;
}

export default function App() {
  return (
    <div>
      <Salam />
      <Salam />
    </div>
  );
}`,
    Demo: DemoKomponen,
  },
  {
    id: 'props',
    judul: 'Props',
    ringkas: 'Mengirim data dari komponen induk ke anak.',
    penjelasan: [
      'Props (properties) adalah cara mengirim data ke dalam komponen, mirip parameter pada fungsi.',
      'Props bersifat read-only: komponen anak tidak boleh mengubah props yang diterimanya.',
    ],
    kode: `function KartuSiswa({ nama, kelas }) {
  return (
    <div className="kartu">
      <h3>{nama}</h3>
      <p>Kelas {kelas}</p>
    </div>
  );
}

<KartuSiswa nama="Budi" kelas="8A" />`,
    Demo: DemoProps,
  },
  {
    id: 'state',
    judul: 'State',
    ringkas: 'Data yang bisa berubah dan membuat tampilan ikut berubah.',
    penjelasan: [
      'State adalah "ingatan" sebuah komponen. Gunakan hook useState untuk membuat state.',
      'Setiap kali state diubah lewat fungsi setter, React akan menggambar ulang (re-render) komponen tersebut.',
    ],
    kode: `import { useState } from 'react';

function Penghitung() {
  const [angka, setAngka] = useState(0);

  return (
    <div>
      <p>Nilai: {angka}</p>
      <button onClick={() => setAngka(angka + 1)}>+1</button>
    </div>
  );
}`,
    Demo: DemoState,
  },
  {
    id: 'event',
    judul: 'Event',
    ringkas: 'Merespons aksi pengguna seperti klik dan ketik.',
    penjelasan: [
      'React menangani event dengan atribut camelCase seperti onClick, onChange, dan onSubmit.',
      'Isi atribut event dengan sebuah fungsi, bukan hasil pemanggilan fungsi.',
    ],
    kode: `function FormNama() {
  const [nama, setNama] = useState('');

  return (
    <>
      <input
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        placeholder="Ketik namamu"
      />
      <p>Halo, {nama || '...'}!</p>
    </>
  );
}`,
    Demo: DemoEvent,
  },
  {
    id: 'kondisional',
    judul: 'Rendering Kondisional',
    ringkas: 'Menampilkan elemen berbeda sesuai kondisi.',
    penjelasan: [
      'Gunakan operator ternary (kondisi ? A : B) atau && untuk menampilkan elemen tertentu hanya saat kondisinya terpenuhi.',
    ],
    kode: `function Status() {
  const [masuk, setMasuk] = useState(false);

  return (
    <div>
      {masuk ? <p>Selamat datang kembali!</p> : <p>Silakan masuk.</p>}
      <button onClick={() => setMasuk(!masuk)}>
        {masuk ? 'Keluar' : 'Masuk'}
      </button>
    </div>
  );
}`,
    Demo: DemoKondisional,
  },
  {
    id: 'list',
    judul: 'List & Key',
    ringkas: 'Menampilkan banyak data dengan map().',
    penjelasan: [
      'Gunakan method map() untuk mengubah array data menjadi daftar elemen.',
      'Setiap elemen dalam daftar wajib memiliki prop key yang unik agar React bisa melacak perubahan dengan efisien.',
    ],
    kode: `function DaftarTugas() {
  const [tugas, setTugas] = useState([
    { id: 1, teks: 'Belajar komponen' },
    { id: 2, teks: 'Belajar state' },
  ]);

  return (
    <ul>
      {tugas.map((t) => (
        <li key={t.id}>{t.teks}</li>
      ))}
    </ul>
  );
}`,
    Demo: DemoList,
  },
];

export default materi;
