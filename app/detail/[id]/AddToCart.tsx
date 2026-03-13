"use client"

import { useEffect, useState } from "react"

type Item = {
    id: number
    nama: string
    harga: number
    deskripsi: string
    gambar: string
}

export default function AddToCart({ item }: { item: Item }) {
    const [cartCount, setCartCount] = useState(0)

    useEffect(() => {
        const stored = localStorage.getItem("myMarketCart")
        if (stored) {
            try {
                const parsed = JSON.parse(stored) as Record<number, number>
                const total = Object.values(parsed).reduce((a, b) => a + b, 0)
                setCartCount(total)
            } catch {
                setCartCount(0)
            }
        }
    }, [])

    function addToCart() {
        const stored = localStorage.getItem("myMarketCart")
        const cart: Record<number, number> = stored ? JSON.parse(stored) : {}
        cart[item.id] = (cart[item.id] ?? 0) + 1
        localStorage.setItem("myMarketCart", JSON.stringify(cart))
        const total = Object.values(cart).reduce((a, b) => a + b, 0)
        setCartCount(total)

        alert(`${item.nama} berhasil ditambahkan ke keranjang! (Total: ${total})`)
    }

    function buyNow() {
        addToCart()
        alert("Lanjut ke pembayaran belum tersedia. Silakan cek keranjang Anda.")
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">Keranjang: <span className="font-semibold">{cartCount}</span> item</div>
                <div className="text-xs text-gray-500">Data disimpan di localStorage browser</div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
                <button
                    type="button"
                    onClick={addToCart}
                    className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                    Tambah ke Keranjang
                </button>
                <button
                    type="button"
                    onClick={buyNow}
                    className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                    Beli Sekarang
                </button>
            </div>
        </div>
    )
}
