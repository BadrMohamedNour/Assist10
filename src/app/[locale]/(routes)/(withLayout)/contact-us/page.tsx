//Components
import ContactUsComponent from "@/components/menu/contactUs/contactUs"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const ContactUsPage: React.FC = (): JSX.Element => {
  return <ContactUsComponent />
}

export default ContactUsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Contact Us"),
    description: t("Contact Us"),
  }
}
