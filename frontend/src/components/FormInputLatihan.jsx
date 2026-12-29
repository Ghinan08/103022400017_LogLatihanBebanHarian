import { useState } from 'react';
import { validasiLatihan } from '../utils/latihan';

export default function FormInputLatihan({ onTambah, draf }) {
  const [nama, setNama] = useState(draf?.nama ?? '');
  const [target, setTarget] = useState(draf?.target ?? '');
  const [set, setSet] = useState(draf?.set ?? '');

  const [pesan, setPesan] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const { valid, errors, data } = validasiLatihan({ nama, target, set });
    if (!valid) {
      setPesan(Object.values(errors).join('. '));
      return;
    }

    onTambah(data);

    setPesan('');
    setNama('');
    setTarget('');
    setSet('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
      <input type="text" placeholder="Nama Gerakan (Cth: Bicep Curl)" aria-label="Nama gerakan" value={nama} onChange={(e) => setNama(e.target.value)} required />
      <input type="text" placeholder="Target Otot (Cth: Lengan)" aria-label="Target otot" value={target} onChange={(e) => setTarget(e.target.value)} required />
      <input type="number" placeholder="Jumlah Set" aria-label="Jumlah set" value={set} onChange={(e) => setSet(e.target.value)} required min="1" />
      <button type="submit">Tambah Latihan</button>
      {pesan && <p role="alert" style={{ width: '100%', margin: 0 }}>{pesan}</p>}
    </form>
  );
}