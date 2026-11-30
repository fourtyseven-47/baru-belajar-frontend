import { Navigate, Outlet } from "react-router";
import { useAuth } from "../AuthContext.jsx";

export default function RuteTerlindungi() {
  const { sudahLogin } = useAuth();

  // Jika belum login, arahkan pengguna ke halaman masuk.
  if (!sudahLogin) {
    return <Navigate to="/masuk" replace />;
  }

  // Jika sudah login, izinkan membuka halaman yang dilindungi.
  return <Outlet />;
}