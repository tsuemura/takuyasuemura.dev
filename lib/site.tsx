import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { type Lang, text } from "@/lib/profile"

const inter = Inter({ subsets: ["latin"] })

export const metadataFor = (lang: Lang): Metadata => ({
  title: text.pageTitle[lang],
  description: text.pageDescription[lang],
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
})

/**
 * English and Japanese each have their own root layout so that the exported
 * HTML carries the right `lang`. Switching language in the browser never goes
 * through the Next router, so the two root layouts do not cause a reload.
 */
export function RootLayout({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
