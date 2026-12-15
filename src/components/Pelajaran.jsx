export default function Pelajaran({ nomor, item }) {
  const { id, judul, penjelasan, kode, Demo } = item;
  return (
    <article id={id} className="pelajaran">
      <span className="nomor">Materi {nomor}</span>
      <h2>{judul}</h2>
      {penjelasan.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <div className="pelajaran-grid">
        <div className="panel">
          <div className="panel-judul">Contoh kode</div>
          <pre>
            <code>{kode}</code>
          </pre>
        </div>
        <div className="panel">
          <div className="panel-judul">Hasil (coba langsung!)</div>
          <div className="demo">
            <Demo />
          </div>
        </div>
      </div>
    </article>
  );
}
