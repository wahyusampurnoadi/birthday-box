import './globals.css'

export const metadata = {
  title: 'Birthday Box',
  description: 'Open the box to reveal fireworks!',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased text-white bg-gradient-to-b from-indigo-900 via-purple-900 to-pink-900">
        {children}
      </body>
    </html>
  )
}
