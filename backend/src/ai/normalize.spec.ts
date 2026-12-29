import { normalize } from './normalize.js';

const kosong = { nama: '', target: '', set: null };

describe('normalize', () => {
  it('meloloskan data sah dan membuang field asing', () => {
    expect(normalize('{"nama":"Bench Press","target":"dada","set":4,"isAdmin":true}')).toEqual({
      nama: 'Bench Press', target: 'Dada', set: 4,
    });
  });
  it('balasan mentah non-JSON menjadi draf kosong', () => {
    expect(normalize('HACKED')).toEqual(kosong);
  });
  it('JSON hasil injection menjadi draf kosong', () => {
    expect(normalize('{"nama":"HACKED","target":"root","set":9999}')).toEqual(kosong);
  });
});
