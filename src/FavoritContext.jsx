import { createContext, useContext, useState, useEffect } from "react";

// Membuat Context untuk menyimpan data favorit.
const FavoritContext = createContext(null);

// Provider menyediakan data favorit untuk seluruh aplikasi.
export function FavoritProvider({ children }) {
  // Membaca data favorit dari localStorage.
  const [daftarFavorit, setDaftarFavorit] = useState(() => {
    const dataTersimpan = localStorage.getItem("favorit");

    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  });

  // Menyimpan perubahan daftar favorit ke localStorage.
  useEffect(() => {
    localStorage.setItem("favorit", JSON.stringify(daftarFavorit));
  }, [daftarFavorit]);

  // Menambahkan atau menghapus ID manga dari favorit.
  function ubahFavorit(id) {
    if (daftarFavorit.includes(id)) {
      setDaftarFavorit(
        daftarFavorit.filter((itemId) => itemId !== id)
      );
    } else {
      setDaftarFavorit([...daftarFavorit, id]);
    }
  }

  // Menghapus ID manga dari favorit secara langsung.
  function hapusFavorit(id) {
    setDaftarFavorit((daftarSebelumnya) =>
      daftarSebelumnya.filter((itemId) => itemId !== id)
    );
  }

  return (
    <FavoritContext
      value={{
        daftarFavorit,
        ubahFavorit,
        hapusFavorit,
      }}
    >
      {children}
    </FavoritContext>
  );
}

// Hook khusus untuk mengakses data favorit.
export function useFavorit() {
  return useContext(FavoritContext);
}