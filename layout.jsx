
import './globals.css'

export const metadata = {
  title: 'GRUPO AGM ELECTRONICS',
  description: 'Electrónica de automoción profesional',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
