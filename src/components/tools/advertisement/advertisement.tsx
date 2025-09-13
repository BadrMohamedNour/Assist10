// Types
import { AdvertisementProps } from "@/utils/types"

// Components
import Link from "next/link"

const Advertisement: React.FC<AdvertisementProps> = ({ url, imagePath, text, className }): JSX.Element => {
  return url ? (
    <Link href={url} className={`advertisement ${className}`} style={{ backgroundImage: `url("${imagePath}")` }}>
      <p>{text}</p>
    </Link>
  ) : (
    <section className={`advertisement ${className}`} style={{ backgroundImage: `url("${imagePath}")` }}>
      <p>{text}</p>
    </section>
  )
}

export default Advertisement
