// Components
import Image from "next/image"
import Link from "next/link"

// Types
import { NewsProps } from "@/utils/types"

// Style
import style from "./styles/news.module.scss"

const News: React.FC<NewsProps> = ({ id, image, title, time, source, className }): JSX.Element => {
  return (
    <Link href={`/news/general/${id}`} className={`${style.news} ${className ? className : ""}`}>
      <div className="img">
        <Image src={image} alt={title} fill={true} />
      </div>
      <div className="info">
        <div className="title">{title}</div>
        <div className="dateSource">
          <span>{time}</span>
          <span>-</span>
          <span>{source}</span>
        </div>
      </div>
    </Link>
  )
}

export default News
