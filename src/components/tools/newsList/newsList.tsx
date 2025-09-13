// Icons
import clockIcon from "../../../../public/icons/clockIcon.svg"

// Components
import Link from "next/link"
import Image from "next/image"
import ButtonS1 from "../buttons/buttonS1"

// Types
import { NewsListProps } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const NewsList: React.FC<NewsListProps> = ({ title, path, list }): JSX.Element => {
  const t = useTranslations("Common")

  return (
    <div className="sidebarS1">
      <div className="head flexBetween">
        <h6>{title}</h6>

        <ButtonS1 path={path} />
      </div>

      <ul>
        {list?.map((news, i) => (
          <li key={i}>
            <Link href="/news/general/1" className="flexCenter">
              <div className="img">
                <Image src={news.image} alt={title} fill={true} />
              </div>
              <div className="info flexColumn">
                <div className="title">{news.title}</div>
                <div className="date flexCenter">
                  <Image src={clockIcon} alt={t("Time")} />
                  <div className="dateSource">
                    <span>{news.time}</span>
                    <span>.</span>
                    <span>{news.source}</span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default NewsList
