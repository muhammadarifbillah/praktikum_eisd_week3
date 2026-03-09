import "./globals.css"

export const metadata = {
  title: "MyMarket",
  description: "Marketplace sederhana menggunakan Next.js"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}