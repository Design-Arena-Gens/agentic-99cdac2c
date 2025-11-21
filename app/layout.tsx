export const metadata = {
  title: 'HPRT1 Gene Classifier',
  description: 'AI-powered HPRT1 gene identification and database classification',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
