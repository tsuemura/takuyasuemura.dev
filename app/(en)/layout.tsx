import "../globals.css"
import { RootLayout, metadataFor } from "@/lib/site"

export const metadata = metadataFor("en")

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>
}
