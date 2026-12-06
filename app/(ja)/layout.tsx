import "../globals.css"
import { RootLayout, metadataFor } from "@/lib/site"

export const metadata = metadataFor("ja")

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="ja">{children}</RootLayout>
}
