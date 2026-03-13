"use client"

import Link from "next/link"
import { useState } from "react"

type Produk = {
    id: number
    nama: string
    harga: number
    deskripsi: string
    gambar: string
}

export default function ProductCard({ produk }: { produk: Produk }) {
    const [added, setAdded] = useState(false)

    function addToCart() {
        const stored = localStorage.getItem("myMarketCart")
        const cart: Record<number, number> = stored ? JSON.parse(stored) : {}
        cart[produk.id] = (cart[produk.id] ?? 0) + 1
        localStorage.setItem("myMarketCart", JSON.stringify(cart))

        setAdded(true)
        setTimeout(() => setAdded(false), 1200)
    }

    return (
        <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="h-52 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                    src={produk.gambar}
                    alt={produk.nama}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-5 flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {produk.nama}
                </h3>
                <p className="text-xl font-bold text-emerald-600">
                    Rp {produk.harga.toLocaleString("id-ID")}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2">{produk.deskripsi}</p>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <button
                        type="button"
                        onClick={addToCart}
                        className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 transition-colors"
                    >
                        {added ? "Ditambahkan!" : "Tambah ke Keranjang"}
                    </button>
                    <Link
                        href={`/detail/${produk.id}`}
                        className="flex-1 rounded-lg border border-blue-600 px-4 py-2 text-center text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                        Lihat Detail
                    </Link>
                </div>
            </div>
        </article>
    )
}
