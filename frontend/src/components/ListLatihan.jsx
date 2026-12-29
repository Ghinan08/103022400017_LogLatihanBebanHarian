import CardLatihan from './CardLatihan';

export default function ListLatihan({ daftarLatihan, jumlahTampil, onMuatLagi }) {
  if (daftarLatihan.length === 0) {
    return <p>Tidak ada data latihan</p>;
  }

  const sisa = daftarLatihan.length - jumlahTampil;

  return (
    <div>
      {daftarLatihan.slice(0, jumlahTampil).map((latihan) => (
        <CardLatihan key={latihan.id} latihan={latihan} />
      ))}
      {sisa > 0 && (
        <button type="button" onClick={onMuatLagi}>
          Muat lebih banyak ({sisa} lagi)
        </button>
      )}
    </div>
  );
}