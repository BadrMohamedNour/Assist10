// Components
import BlogsComponent from "@/components/blogs/index"

// Types
import { MetaData } from "@/utils/types"

// Hooks
import { getTranslations } from "next-intl/server"

const NewsPage: React.FC = (): JSX.Element => {
  return <BlogsComponent />
}

export default NewsPage

export const generateMetadata = async (): Promise<MetaData> => {
  const t = await getTranslations("metadata")

  return {
    title: t("News"),
    description: "News",
  }
}
