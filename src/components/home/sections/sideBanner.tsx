// Components
import Image from "next/image"

const SideBanner = () => {
  return (
    <section className="sideBanner">
      <div className="img">
        <Image src="/photos/sidebar.png" alt="" fill={true} />
      </div>

      <div className="content">تابع البث المباشر وشارك في مسابقات الفرق المفضلة</div>
    </section>
  )
}

export default SideBanner
