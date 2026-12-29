import { useMemo } from 'react';
import { hitungStatistik } from '../utils/latihan';

export default function StatistikSet({ daftarLatihan }) {
  const { variasiGerakan, totalSet } = useMemo(
    () => hitungStatistik(daftarLatihan),
    [daftarLatihan],
  );

  return (
    <div style={{ backgroundColor: '#2a2a2a', color: '#f3f4f6', padding: '10px', borderRadius: '8px', marginBottom: '20px' }}>
      <p style={{ margin: '5px 0' }}>Variasi Gerakan: {variasiGerakan}</p>
      <p style={{ margin: '5px 0' }}>Total Set Keseluruhan: {totalSet}</p>
    </div>
  );
}