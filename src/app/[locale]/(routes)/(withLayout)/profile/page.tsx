//Components
import ProfileComponent from "@/components/profile/profile"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const ProfilePage: React.FC = (): JSX.Element => {
  return <ProfileComponent />
}

export default ProfilePage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Profile"),
    description: t("Profile"),
  }
}
