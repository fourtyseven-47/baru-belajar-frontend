import { Routes, Route } from "react-router";

import Navbar from "./components/navbar.jsx";

import HalamanDaftar from "./pages/HalamanDaftar.jsx";
import HalamanDetail from "./pages/HalamanDetail.jsx";
import HalamanFavorit from "./pages/HalamanFavorit.jsx";
import HalamanTidakDitemukan from "./pages/HalamanTidakDitemukan.jsx";

import HalamanMasuk from "./pages/HalamanMasuk.jsx";
import HalamanRegister from "./pages/HalamanRegister.jsx";
import HalamanAdmin from "./pages/HalamanAdmin.jsx";

import RuteTerlindungi from "./components/RuteTerlindungi.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">

      <Navbar />

      <div className="flex-grow">
        <Routes>

          {/* Halaman utama */}
          <Route path="/" element={<HalamanDaftar />} />

          {/* Halaman detail manga */}
          <Route path="/manga/:id" element={<HalamanDetail />} />

          {/* Halaman favorit */}
          <Route path="/favorit" element={<HalamanFavorit />} />

          {/* Halaman autentikasi */}
          <Route path="/masuk" element={<HalamanMasuk />} />
          <Route path="/daftar" element={<HalamanRegister />} />

          {/* Halaman Admin yang dilindungi */}
          <Route element={<RuteTerlindungi />}>
            <Route path="/admin" element={<HalamanAdmin />} />
          </Route>

          {/* Halaman tidak ditemukan */}
          <Route path="*" element={<HalamanTidakDitemukan />} />

        </Routes>
      </div>

      <footer className="bg-slate-800 text-white text-center py-6 mt-auto">
        <p className="text-sm">
          © 2026 Manga Library. Dibuat untuk Tugas Frontend.
        </p>
      </footer>

    </div>
  );
}

export default App;