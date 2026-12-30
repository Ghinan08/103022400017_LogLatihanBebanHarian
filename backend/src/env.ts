const WAJIB = ['DATABASE_URL', 'JWT_SECRET', 'APP_USERNAME', 'APP_PASSWORD', 'CORS_ORIGIN', 'GROQ_API_KEY'];

export function cekEnv() {
  const kosong = WAJIB.filter((k) => !process.env[k]);
  if (kosong.length) throw new Error(`Env belum diisi: ${kosong.join(', ')}`);
}
