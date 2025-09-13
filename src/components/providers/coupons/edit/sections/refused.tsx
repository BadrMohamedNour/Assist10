// Components
import Image from "next/image"

// Icons
import refused from "../../../../../../public/icons/refusedIcon.svg"

// Hooks
import { useTranslations } from "next-intl"

const Refused: React.FC = (): JSX.Element => {
  const t = useTranslations("Providers")

  return (
    <div className="refused">
      <div className="flexCenter">
        <Image src={refused} alt={t("Rejected by administrator")} />
        <span>{t("Rejected by administrator")}</span>
      </div>
      <h3>{t("Reasons for rejection")}:</h3>
      <ul>
        <li>الإعلان يحتوي على محتوى محظور أو لا يلتزم بسياسات المنصة</li>
        <li>النصوص أو الصور المستخدمة في الإعلان غير مفهومة أو منخفضة الجودة</li>
        <li>الرابط المرفق بالإعلان يؤدي إلى صفحة خطأ (404)</li>
      </ul>
    </div>
  )
}

export default Refused
