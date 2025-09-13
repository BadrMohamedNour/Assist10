// Components
import Header from "@/components/layout/header/header"
import Footer from "@/components/layout/footer/footer"
import DeviceSpecificContent from "@/components/tools/deviceSpecificContent/deviceSpecificContent"

// Types
import { RootLayoutProps } from "@/utils/types"

export default function PagesLayout({ children }: RootLayoutProps) {
  return (
    <DeviceSpecificContent>
      <Header />
      {children}
      <Footer />
    </DeviceSpecificContent>
  )
}
