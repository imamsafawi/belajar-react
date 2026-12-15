import { useState } from 'react';
import kuis from '../data/kuis';

export default function Kuis() {
  const [jawaban, setJawaban] = useState({});
  const [selesai, setSelesai] = useState(false);

  const skor = kuis.filter((s, i) => jawaban[i] === s.jawaban).length;
  const semuaTerjawab = Object.keys(jawaban).length === kuis.length;

  const ulangi = () => {
    setJawaban({});
    setSelesai(false);
  };

  return (
    <section id="kuis" className="kuis">
      <h2>Kuis Singkat</h2>
      <p>Uji pemahamanmu tentang dasar-dasar React.</p>
      {kuis.map((soal, i) => (
        <fieldset key={i} className="soal">
          <legend>
            {i + 1}. {soal.pertanyaan}
          </legend>
          {soal.pilihan.map((p, j) => {
            let kelas = 'pilihan';
            if (selesai && j === soal.jawaban) kelas += ' benar';
            else if (selesai && jawaban[i] === j) kelas += ' salah';
            return (
              <label key={j} className={kelas}>
                <input
                  type="radio"
                  name={`soal-${i}`}
                  checked={jawaban[i] === j}
                  disabled={selesai}
                  onChange={() => setJawaban({ ...jawaban, [i]: j })}
                />
                {p}
                {selesai && j === soal.jawaban && <span className="sr-only"> (jawaban benar)</span>}
                {selesai && jawaban[i] === j && j !== soal.jawaban && (
                  <span className="sr-only"> (jawabanmu salah)</span>
                )}
              </label>
            );
          })}
        </fieldset>
      ))}
      {selesai ? (
        <div className="hasil">
          <p>
            Skor kamu: <strong>{skor}</strong> dari {kuis.length}
            {skor === kuis.length ? ' — Sempurna!' : ''}
          </p>
          <button onClick={ulangi}>Ulangi Kuis</button>
        </div>
      ) : (
        <button disabled={!semuaTerjawab} onClick={() => setSelesai(true)}>
          Periksa Jawaban
        </button>
      )}
    </section>
  );
}
