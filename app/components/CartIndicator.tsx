"use client"

import { useEffect, useState } from "react"

function getCartTotal() {
    try {
        const stored = localStorage.getItem("myMarketCart")
        if (!stored) return 0
        const cart = JSON.parse(stored) as Record<number, number>
        return Object.values(cart).reduce((total, qty) => total + qty, 0)
    } catch {
        return 0
    }
}

export default function CartIndicator() {
    const [count, setCount] = useState(0)

    useEffect(() => {
        setCount(getCartTotal())

        const onStorage = () => setCount(getCartTotal())
        window.addEventListener("storage", onStorage)

        return () => window.removeEventListener("storage", onStorage)
    }, [])

    return (
        <button
            type="button"
            className="relative inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            title="Lihat keranjang"
            onClick={() => alert("Fitur keranjang belum tersedia. Coba klik pada produk untuk menambah.")}
        >
            🛒
            <span>Keranjang</span>
            {count > 0 && (
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold">
                    {count}
                </span>
            )}
        </button>
    )
}
