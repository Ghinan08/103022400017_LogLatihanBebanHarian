import { useState } from 'react';

export default function AsistenAI({ api, onDraf }) {
  const [token, setToken] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [teks, setTeks] = useState('');
  const [pesan, setPesan] = useState('');
  const [memuat, setMemuat] = useState(false);

  const kirim = async (path, body) => {
    setPesan('');
    setMemuat(true);
    try {
      const res = await fetch(`${api}${path}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) setToken('');
        if (res.status === 429) throw new Error('Terlalu banyak permintaan, coba lagi sebentar');
        throw new Error([].concat(data.message).join('. '));
      }
      return data;
    } catch (e) {
      setPesan(e.message);
      return null;
    } finally {
      setMemuat(false);
    }
  };

  const login = async (e) => {
    e.preventDefault();
    const data = await kirim('/auth/login', { username, password });
    if (data) {
      setToken(data.access_token);
      setPassword('');
    }
  };

  const isiDraf = async (e) => {
    e.preventDefault();
    const draf = await kirim('/ai/parse-latihan', { teks });
    if (!draf) return;
    onDraf(draf);
    setPesan(
      draf.nama && draf.target && draf.set
        ? 'Draf AI siap. Periksa lalu klik "Tambah Latihan" untuk menyimpan.'
        : 'AI tidak menemukan data lengkap. Lengkapi form secara manual.',
    );
  };

  return (
    <section style={{ border: '1px dashed #646cff', borderRadius: '8px', padding: '12px', marginBottom: '20px' }}>
      <strong>Asisten AI</strong>
      <p style={{ margin: '5px 0', fontSize: '14px' }}>
        Teks dikirim ke layanan AI eksternal (Groq). Jangan tulis data pribadi.
      </p>
      {!token ? (
        <form onSubmit={login} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <input aria-label="Username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input aria-label="Password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" disabled={memuat}>Login</button>
        </form>
      ) : (
        <form onSubmit={isiDraf} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <textarea aria-label="Catatan latihan" placeholder="Cth: tadi bench press 4 set buat dada" value={teks} onChange={(e) => setTeks(e.target.value)} maxLength={300} required style={{ width: '100%' }} />
          <button type="submit" disabled={memuat}>{memuat ? 'Memproses...' : 'Isi Form dengan AI'}</button>
        </form>
      )}
      {pesan && <p role="status" style={{ margin: '8px 0 0' }}>{pesan}</p>}
    </section>
  );
}
