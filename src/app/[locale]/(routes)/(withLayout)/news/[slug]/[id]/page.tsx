//Components
import BlogComponent from "@/components/blogs/blog/blog"

// Types
import { MetaData, Params } from "@/utils/types"

// Actions
import { newsById } from "@/apiCalls/newsByIdApiCall"

const HomePage: React.FC<Params> = async ({ params }): Promise<JSX.Element> => {
  const { id } = params

  const news = await newsById(id)

  return <BlogComponent news={news} />
}

export default HomePage

export const generateMetadata = async ({ params }: Params): Promise<MetaData> => {
  const { id } = params

  const news = await newsById(id)

  return {
    title: news.news_details.title,
    description: news.news_details.description,
    openGraph: {
      title: news.news_details.title,
      description: news.news_details.title,
      images: [news.news_details.image],
    },
  }
}
