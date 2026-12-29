import { describe, expect, it } from 'vitest';
import { filterLatihan, hitungStatistik, validasiLatihan } from './latihan';

const contoh = [
  { id: 1, nama: 'Bicep Curl', target: 'Lengan', set: 3 },
  { id: 2, nama: 'Bench Press', target: 'Dada', set: 4 },
  { id: 3, nama: 'Tricep Pushdown', target: 'Lengan', set: 2 },
];

describe('validasiLatihan', () => {
  it('menerima input benar dan merapikan datanya (happy path)', () => {
    
    const input = { nama: '  Squat ', target: 'Kaki', set: '4' };
    
    const hasil = validasiLatihan(input);
    
    expect(hasil.valid).toBe(true);
    expect(hasil.data).toEqual({ nama: 'Squat', target: 'Kaki', set: 4 });
  });

  it('menolak nama dan target yang hanya berisi spasi', () => {
    
    const input = { nama: '   ', target: ' ', set: '3' };
    
    const hasil = validasiLatihan(input);
    
    expect(hasil.valid).toBe(false);
    expect(Object.keys(hasil.errors)).toEqual(['nama', 'target']);
    expect(hasil.data).toBeNull();
  });

  it.each(['0', '-2', '2.5', 'abc', ''])('menolak jumlah set "%s"', (set) => {
    
    const input = { nama: 'Squat', target: 'Kaki', set };
    
    const hasil = validasiLatihan(input);
    
    expect(hasil.valid).toBe(false);
    expect(hasil.errors.set).toBeDefined();
  });
});

describe('hitungStatistik', () => {
  it('menghitung jumlah gerakan dan total set (happy path)', () => {
    
    const daftar = contoh;
    
    const hasil = hitungStatistik(daftar);
    
    expect(hasil).toEqual({ variasiGerakan: 3, totalSet: 9 });
  });

  it('mengembalikan nol untuk daftar kosong', () => {
    
    const daftar = [];
    
    const hasil = hitungStatistik(daftar);
    
    expect(hasil).toEqual({ variasiGerakan: 0, totalSet: 0 });
  });

  it('tetap menjumlah angka jika set berupa string atau tidak valid', () => {
    
    const daftar = [{ set: '3' }, { set: 4 }, { set: 'abc' }];
    
    const hasil = hitungStatistik(daftar);
    
    expect(hasil.totalSet).toBe(7);
  });
});

describe('filterLatihan', () => {
  it('mencari berdasarkan nama tanpa peka huruf besar/kecil (happy path)', () => {
    
    const kataKunci = '  BENCH ';
    
    const hasil = filterLatihan(contoh, kataKunci);
    
    expect(hasil.map((l) => l.id)).toEqual([2]);
  });

  it('mencari berdasarkan target otot', () => {
    
    const kataKunci = 'lengan';
    
    const hasil = filterLatihan(contoh, kataKunci);
    
    expect(hasil.map((l) => l.id)).toEqual([1, 3]);
  });

  it('mengembalikan semua data jika kata kunci kosong', () => {
    
    const kataKunci = '   ';
    
    const hasil = filterLatihan(contoh, kataKunci);
    
    expect(hasil).toEqual(contoh);
  });

  it('mengembalikan array kosong jika tidak ada yang cocok', () => {
    
    const kataKunci = 'renang';
    
    const hasil = filterLatihan(contoh, kataKunci);
    
    expect(hasil).toEqual([]);
  });
});