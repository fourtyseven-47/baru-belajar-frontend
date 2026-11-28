import { createContext, useContext, useState } from "react";

// Membuat Context untuk autentikasi.
const AuthContext = createContext(null);

// Provider untuk menyediakan informasi autentikasi.
export function AuthProvider({ children }) {
  // Mengambil token dari localStorage.
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // Mengambil email pengguna dari localStorage.
  const [email, setEmail] = useState(() => {
    return localStorage.getItem("email") || null;
  });

  // Fungsi untuk menyimpan informasi ketika pengguna berhasil login.
  function masuk(accessToken, emailPengguna) {
    setToken(accessToken);
    setEmail(emailPengguna);

    localStorage.setItem("token", accessToken);
    localStorage.setItem("email", emailPengguna);
  }

  // Fungsi untuk menghapus informasi ketika pengguna logout.
  function keluar() {
    setToken(null);
    setEmail(null);

    localStorage.removeItem("token");
    localStorage.removeItem("email");
  }

  return (
    <AuthContext
      value={{
        token,
        email,
        masuk,
        keluar,
        sudahLogin: Boolean(token),
      }}
    >
      {children}
    </AuthContext>
  );
}

// Hook untuk mengakses informasi autentikasi.
export function useAuth() {
  return useContext(AuthContext);
}