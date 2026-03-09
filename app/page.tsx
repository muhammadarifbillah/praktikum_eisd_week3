import produk from "../data/produk"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">MyMarket</h1>
            </div>
            <div className="flex-1 max-w-md mx-8">
              <input
                type="text"
                placeholder="Cari produk..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900">
                🛒 Keranjang
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Produk Terbaru
          </h1>
          <p className="text-xl text-gray-600">
            Temukan produk terbaik untuk kebutuhan Anda
          </p>
        </div>
      </header>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {produk.map((item) => (
            <article key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <span className="text-gray-500 text-lg">📦</span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {item.nama}
                </h3>
                <p className="text-2xl font-bold text-green-600 mb-3">
                  Rp {item.harga.toLocaleString('id-ID')}
                </p>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {item.deskripsi}
                </p>
                <Link
                  href={`/detail/${item.id}`}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center block font-medium"
                >
                  Lihat Detail
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 MyMarket. Semua hak dilindungi.</p>
        </div>
      </footer>
    </main>
  )
}