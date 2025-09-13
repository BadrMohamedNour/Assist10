import Image from "next/image"

// Icons
import searchIconsS2 from "../../../../../../../public/icons/searchIconsS2.svg"

// Components
import { Form, Radio } from "antd"

// Types
import { CollapseSectionProps } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

const CollapseSection: React.FC<CollapseSectionProps & { onRadioChange: (name: string, value: string) => void }> = ({
  placeholder,
  data,
  name,
  onRadioChange,
}): JSX.Element => {
  const t = useTranslations("News")

  const handleChange = (e: any) => {
    onRadioChange(name, e.target.value)
  }

  return (
    <div>
      <div className="searchBox flexCenter">
        <span className="flex">
          <Image src={searchIconsS2} alt={t("search")} />
        </span>
        <input type="text" placeholder={placeholder} />
      </div>
      <div className="radioGroup flexColumn">
        <Form.Item name={name}>
          <Radio.Group name={name} onChange={handleChange}>
            {data?.map((item) => (
              <Radio value={item.name} className="flexCenter" key={item.id}>
                <div className="flexCenter">
                  {item.image_path && (
                    <span className="avatar">
                      <Image src={item.image_path} height={22} width={22} alt={item.name} />
                    </span>
                  )}
                  <span>{item.name}</span>
                </div>
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
      </div>
    </div>
  )
}

export default CollapseSection
