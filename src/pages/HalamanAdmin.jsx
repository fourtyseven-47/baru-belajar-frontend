import { useFavorit } from "../FavoritContext.jsx";
import { useState, useEffect } from "react";

import Kartu from "../components/kartu.jsx";
import FormTambah from "../components/formTambah.jsx";

import { ALAMAT_API } from "../alamat.js";
import { useAuth } from "../AuthContext.jsx";

import { useNavigate } from "react-router";

function HalamanAdmin() {
  const [daftarItem, setDaftarItem] = useState([]);
  const [status, setStatus] = useState("memuat");

  const { token, keluar } = useAuth();
  const { hapusFavorit } = useFavorit();
  const navigate = useNavigate();

  // Mengambil data manga dari server.
  useEffect(() => {
    async function ambilData() {
      try {
        const respon = await fetch(ALAMAT_API);

        if (!respon.ok) {
          throw new Error("Gagal mengambil data manga.");
        }

        const data = await respon.json();

        setDaftarItem(data);
        setStatus("berhasil");
      } catch (error) {
        console.error(error);
        setStatus("gagal");
      }
    }

    ambilData();
  }, []);

  // Menangani token yang tidak valid.
  function tanganiUnauthorized() {
    keluar();
    alert("Sesi login berakhir. Silakan masuk kembali.");
    navigate("/masuk");
  }

  // Menambahkan manga baru.
  async function tambahItem(itemBaru) {
    try {
      const respon = await fetch(ALAMAT_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(itemBaru),
      });

      if (respon.status === 401) {
        tanganiUnauthorized();
        return false;
      }

      if (!respon.ok) {
        throw new Error("Gagal menambahkan manga.");
      }

      const data = await respon.json();

      setDaftarItem((daftarSebelumnya) => [
        ...daftarSebelumnya,
        data,
      ]);

      alert("Manga berhasil ditambahkan!");

      return true;
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan manga!");
      return false;
    }
  }

  // Menghapus manga berdasarkan ID.
  async function hapusItem(id) {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus manga ini?"
    );

    if (!konfirmasi) return;

    try {
      const respon = await fetch(`${ALAMAT_API}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (respon.status === 401) {
        tanganiUnauthorized();
        return;
      }

      if (!respon.ok) {
        throw new Error("Gagal menghapus manga.");
      }

      setDaftarItem((daftarSebelumnya) =>
        daftarSebelumnya.filter((item) => item.id !== id)
      );
      // Hapus juga ID manga dari daftar favorit.
      hapusFavorit(id);

      alert("Manga berhasil dihapus!");
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus manga!");
    }
  }

  // Mengambil kategori yang tersedia.
  const daftarKategori = [
    ...new Set(daftarItem.map((item) => item.kategori)),
  ];

  let isi;

  if (status === "memuat") {
    isi = (
      <p className="text-center text-slate-500 py-10">
        Memuat koleksi manga...
      </p>
    );
  } else if (status === "gagal") {
    isi = (
      <p className="text-center text-red-600 py-10">
        Gagal memuat koleksi manga.
      </p>
    );
  } else if (daftarItem.length === 0) {
    isi = (
      <p className="text-center text-slate-500 py-10">
        Belum ada manga.
      </p>
    );
  } else {
    isi = (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {daftarItem.map((item) => (
          <Kartu
            key={item.id}
            item={item}
            onHapus={hapusItem}
          />
        ))}
      </div>
    );
  }

  return (
    <main className="max-w-6xl w-full mx-auto px-6 py-10 flex-1">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">
          Admin Manga Library
        </h2>

        <p className="text-slate-500 mt-2">
          Kelola koleksi manga melalui halaman administrator.
        </p>
      </div>

      <FormTambah
        onTambah={tambahItem}
        daftarKategori={daftarKategori}
      />

      <div className="mb-5">
        <h3 className="text-xl font-bold text-slate-800">
          Daftar Koleksi Manga
        </h3>

        <p className="text-slate-500 mt-1">
          Total {daftarItem.length} manga.
        </p>
      </div>

      {isi}
    </main>
  );
}

export default HalamanAdmin;