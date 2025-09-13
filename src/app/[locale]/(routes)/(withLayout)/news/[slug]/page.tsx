// Components
import { getNews } from "@/apiCalls/newsApiCall"
import NewsCategoryComponent from "@/components/blogs/category/newsCategory"
import { Params } from "@/utils/types"

// Types
import type { Metadata } from "next"

const NewsPage: React.FC<{ params: { slug: string } }> = async ({ params }): Promise<JSX.Element> => {
  const { slug } = params

  const news = await getNews(slug)

  return <NewsCategoryComponent news={news} />
}

export default NewsPage

export const metadata: Metadata = {
  title: "أخبار مهمة",
  description: "أخبار مهمة",
}
