// Fonts
import { IBM_Plex_Sans_Arabic } from "next/font/google"

// Global Styles
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "@/styles/globals.scss"
import "@/styles/sections.scss"

// Components
import Head from "next/head"
import ThemeProvider from "@/components/tools/themeProvider/themeProvider"

// Hooks
import { ConfigProvider } from "antd"
import Providers from "@/store/provider"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, getTranslations } from "next-intl/server"

// Types
import { MetaData, RootLayoutProps } from "@/utils/types"

// Scripts
import AdSense from "@/components/tools/AdSense/AdSense"

const iBM_Plex_Sans_Arabic = IBM_Plex_Sans_Arabic({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "700"],
})

export default async function RootLayout({ children, params: { locale } }: RootLayoutProps) {
  const messages = await getMessages()

  return (
    <Providers>
      <html lang={locale}>
        <Head>
          <head>
            <AdSense pId="ca-pub-1234567890123456" />
          </head>
        </Head>
        <body className={iBM_Plex_Sans_Arabic.className}>
          <NextIntlClientProvider messages={messages}>
            <ThemeProvider>
              <ConfigProvider
                direction={locale === "ar" ? "rtl" : "ltr"}
                theme={{
                  token: {
                    fontFamily: "__IBM_Plex_Sans_Arabic_dd52c9, __IBM_Plex_Sans_Arabic_Fallback_dd52c9",
                  },
                }}
              >
                {children}
              </ConfigProvider>
            </ThemeProvider>
          </NextIntlClientProvider>
        </body>
      </html>
    </Providers>
  )
}

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Assist 10"),
    description: t("Assist 10"),
    metadataBase: new URL("https://assist-10.com"),
    icons: { icon: "/icons/favIcon.png" },
    keywords: [""],
    openGraph: {
      title: t("Assist 10"),
      description: "",
      images: ["images/logoS2.svg"],
      url: "https://assist-10.com/",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: t("Assist 10"),
      description: "",
      site: t("Assist 10"),
      creator: "@inbrief",
      images: ["images/logoS2.svg"],
    },
  }
}
