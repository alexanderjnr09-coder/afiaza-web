export const metadata = {
  title: 'Afiaza - Cotiza tu Seguro de Auto en Panamá',
  description: 'Compara, elige y ahorra en tu seguro de auto. Todo 100% online.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
