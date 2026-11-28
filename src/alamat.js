// Mengambil alamat server dari environment variable.
const ALAMAT_SERVER = import.meta.env.VITE_ALAMAT_SERVER;

// Alamat API untuk mengambil dan mengelola manga.
export const ALAMAT_API = `${ALAMAT_SERVER}/manga`;

// Alamat API untuk proses login.
export const ALAMAT_LOGIN = `${ALAMAT_SERVER}/login`;

// Alamat API untuk proses pendaftaran akun.
export const ALAMAT_REGISTER = `${ALAMAT_SERVER}/register`;