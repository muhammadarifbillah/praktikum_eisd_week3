import produk from "../data/produk"
import CartIndicator from "./components/CartIndicator"
import ProductCard from "./components/ProductCard"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-3xl">🛍️</span>
              <h1 className="text-2xl font-bold text-slate-900">MyMarket</h1>
            </div>
            <div className="flex-1 max-w-md mx-8">
              <input
                type="text"
                placeholder="Cari produk..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center">
              <CartIndicator />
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {produk.map((item) => (
            <ProductCard key={item.id} produk={item} />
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