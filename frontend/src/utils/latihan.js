export function validasiLatihan({ nama = '', target = '', set = '' } = {}) {
  const data = {
    nama: String(nama).trim(),
    target: String(target).trim(),
    set: Number(set),
  };
  const errors = {};
  if (!data.nama) errors.nama = 'Nama gerakan wajib diisi';
  if (!data.target) errors.target = 'Target otot wajib diisi';
  if (!Number.isInteger(data.set) || data.set < 1) {
    errors.set = 'Jumlah set harus bilangan bulat minimal 1';
  }
  const valid = Object.keys(errors).length === 0;
  return { valid, errors, data: valid ? data : null };
}

export function hitungStatistik(daftar = []) {
  const totalSet = daftar.reduce((total, item) => total + (Number(item.set) || 0), 0);
  return { variasiGerakan: daftar.length, totalSet };
}

export function filterLatihan(daftar = [], kataKunci = '') {
  const q = kataKunci.trim().toLowerCase();
  if (!q) return daftar;
  return daftar.filter(
    ({ nama, target }) =>
      nama.toLowerCase().includes(q) || target.toLowerCase().includes(q),
  );
}