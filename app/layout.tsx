/* eslint-disable @next/next/no-page-custom-font */

import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@400;700&family=Inter:wght@600&family=Newsreader:wght@400&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => { try { const key = 'theme'; const stored = localStorage.getItem(key); const theme = stored === 'dark' ? 'dark' : 'light'; const root = document.documentElement; root.classList.toggle('dark', theme === 'dark'); root.style.colorScheme = theme; } catch (error) {} })();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground">{children}</body>
    </html>
  );
}
