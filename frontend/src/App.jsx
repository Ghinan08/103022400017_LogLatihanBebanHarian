import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header';
import StatistikSet from './components/StatistikSet';
import FormInputLatihan from './components/FormInputLatihan';
import ListLatihan from './components/ListLatihan';
import AsistenAI from './components/AsistenAI';
import useDebounce from './hooks/useDebounce';
import { filterLatihan } from './utils/latihan';
import './App.css';

const API = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

const PER_HALAMAN = 20;

export default function App() {
  const [daftarLatihan, setDaftarLatihan] = useState([]);

  const [draf, setDraf] = useState(null);
  const [kataKunci, setKataKunci] = useState('');
  const [jumlahTampil, setJumlahTampil] = useState(PER_HALAMAN);
  const kataKunciTertunda = useDebounce(kataKunci, 300);

  const hasilCari = useMemo(
    () => filterLatihan(daftarLatihan, kataKunciTertunda),
    [daftarLatihan, kataKunciTertunda],
  );

  const muatData = async () => {
    const res = await fetch(`${API}/latihan`);
    setDaftarLatihan(await res.json());
  };

  useEffect(() => { muatData(); }, []);

  const tambahLatihan = async (latihanBaru) => {
    await fetch(`${API}/latihan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(latihanBaru),
    });
    muatData();
  };

  return (
    <main style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <Header />
      <StatistikSet daftarLatihan={daftarLatihan} />
      <AsistenAI api={API} onDraf={(d) => setDraf({ ...d, id: Date.now() })} />
      {/* key baru = form diisi ulang dengan draf. Belum ada yang disimpan. */}
      <FormInputLatihan key={draf?.id ?? 'manual'} draf={draf} onTambah={tambahLatihan} />
      <input
        type="search"
        aria-label="Cari latihan"
        placeholder="Cari nama gerakan atau target otot..."
        value={kataKunci}
        onChange={(e) => {
          setKataKunci(e.target.value);
          setJumlahTampil(PER_HALAMAN);
        }}
        style={{ width: '100%', boxSizing: 'border-box', padding: '8px', marginBottom: '15px' }}
      />
      <ListLatihan
        daftarLatihan={hasilCari}
        jumlahTampil={jumlahTampil}
        onMuatLagi={() => setJumlahTampil((n) => n + PER_HALAMAN)}
      />
    </main>
  );
}