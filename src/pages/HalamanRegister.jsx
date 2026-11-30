import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../AuthContext.jsx";
import { ALAMAT_REGISTER } from "../alamat.js";

export default function HalamanDaftar() {
  const navigate = useNavigate();
  const { masuk } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pesan, setPesan] = useState("");
  const [memuat, setMemuat] = useState(false);

  async function handleDaftar(e) {
    e.preventDefault();
    setPesan("");
    setMemuat(true);

    try {
      const response = await fetch(ALAMAT_REGISTER, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Pendaftaran gagal.");
      }

      masuk(data.accessToken, data.user.email);
      navigate("/admin");
    } catch (error) {
      setPesan(error.message);
    } finally {
      setMemuat(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-2">
          Daftar Akun
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Buat akun untuk mengelola Manga Library.
        </p>

        <form onSubmit={handleDaftar} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Masukkan email"
              required
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Kata Sandi
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              required
              minLength={4}
              className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {pesan && (
            <p className="text-red-500 text-sm">
              {pesan}
            </p>
          )}

          <button
            type="submit"
            disabled={memuat}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {memuat ? "Mendaftarkan..." : "Daftar"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Sudah punya akun?{" "}
          <Link
            to="/masuk"
            className="text-indigo-600 font-semibold hover:underline"
          >
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}