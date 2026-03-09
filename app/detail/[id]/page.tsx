import produk from "../../../data/produk"

export default async function DetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params

  const item = produk.find(
    (p) => p.id === Number(id)
  )

  if (!item) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Produk Tidak Ditemukan</h2>
          <p className="text-gray-600 mb-6">Maaf, produk yang Anda cari tidak tersedia.</p>
          <a
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Kembali ke Beranda
          </a>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2">
              <div className="h-64 md:h-96 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 text-lg">Gambar Produk</span>
              </div>
            </div>
            <div className="md:w-1/2 p-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{item.nama}</h1>
              <p className="text-3xl font-bold text-green-600 mb-6">
                Rp {item.harga.toLocaleString('id-ID')}
              </p>
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Deskripsi</h3>
                <p className="text-gray-600 leading-relaxed">{item.deskripsi}</p>
              </div>
              <div className="flex gap-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Tambah ke Keranjang
                </button>
                <button className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium">
                  Beli Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <a
            href="/"
            className="inline-block bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            ← Kembali ke Beranda
          </a>
        </div>
      </div>
    </main>
  )
}