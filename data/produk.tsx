type Produk = {
  id: number
  nama: string
  harga: number
  deskripsi: string
}

const produk: Produk[] = [
  {
    id: 1,
    nama: "Laptop Gaming",
    harga: 15000000,
    deskripsi: "Laptop gaming dengan performa tinggi untuk bermain game berat."
  },
  {
    id: 2,
    nama: "Smartphone",
    harga: 5000000,
    deskripsi: "Smartphone dengan kamera berkualitas dan baterai tahan lama."
  },
  {
    id: 3,
    nama: "Headphone",
    harga: 800000,
    deskripsi: "Headphone dengan kualitas suara jernih dan bass kuat."
  },
  {
    id: 4,
    nama: "Smartwatch",
    harga: 1200000,
    deskripsi: "Jam tangan pintar dengan fitur kesehatan dan notifikasi."
  }
]

export default produk