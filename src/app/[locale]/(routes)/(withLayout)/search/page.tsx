//Components
import SearchComponent from "@/components/blogs/search/search"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const SearchPage: React.FC = (): JSX.Element => {
  return <SearchComponent />
}

export default SearchPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("Search"),
    description: t("Search"),
  }
}
