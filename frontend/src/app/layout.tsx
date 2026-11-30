// @ts-ignore - Next.js handles global CSS imports through its bundler
import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Toaster } from "react-hot-toast"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Watermark } from "@/components/brand/Watermark"
import { LanguageProvider } from "@/lib/i18n/LanguageProvider"

export const metadata: Metadata = {
  title: "GA Tervina Nursing | نظام إدارة الرعاية الصحية",
  description: "نظام إدارة رعاية صحية للمستشفيات والعيادات",
  keywords: "healthcare, hospital management, medical software, patient care",
  authors: [{ name: "GeOrGe Adel" }],
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#34C759",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <body className="h-full antialiased">
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
          <Watermark />
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgb(var(--card))',
                color: 'rgb(var(--foreground))',
                border: '1px solid rgb(var(--border))',
                borderRadius: '12px',
                boxShadow: 'var(--shadow-lg)',
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
