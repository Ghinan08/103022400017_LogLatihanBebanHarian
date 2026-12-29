export const TARGET_OTOT = ['Dada', 'Punggung', 'Kaki', 'Bahu', 'Lengan', 'Perut'];

export interface DrafLatihan {
  nama: string;
  target: string;
  set: number | null;
}

const KOSONG: DrafLatihan = { nama: '', target: '', set: null };

// Output model = data tidak tepercaya. Hanya 3 field ini yang diteruskan.
export function normalize(raw: unknown): DrafLatihan {
  let obj: any;
  try {
    obj = JSON.parse(String(raw));
  } catch {
    return { ...KOSONG };
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { ...KOSONG };

  const nama =
    typeof obj.nama === 'string' ? obj.nama.replace(/[<>]/g, '').trim().slice(0, 60) : '';
  const target =
    TARGET_OTOT.find((t) => t.toLowerCase() === String(obj.target).trim().toLowerCase()) ?? '';
  const set = Number.isInteger(obj.set) && obj.set >= 1 && obj.set <= 20 ? obj.set : null;

  // Tanpa target maupun set yang sah, anggap bukan data latihan.
  if (!target && set === null) return { ...KOSONG };
  return { nama, target, set };
}
