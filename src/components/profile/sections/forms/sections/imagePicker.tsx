import Image from "next/image"

// Components
import { Form, message, Upload } from "antd"

// Types
import type { GetProp, UploadProps } from "antd"
import { Dispatch, SetStateAction, useState } from "react"

// Icons
import avatar from "../../../../../../public/icons/userIcon.svg"
import addIcon from "../../../../../../public/icons/addIcon.svg"

// Hooks
import { useTranslations } from "next-intl"

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0]

const ImagePicker: React.FC<{
  image: File | null | undefined
  setImage: Dispatch<SetStateAction<File | null | undefined>>
}> = ({ image, setImage }) => {
  const t = useTranslations("Profile")

  const [imageError, setImageError] = useState<string | null>(null)

  // Validation Logic
  const validateImage = (file: FileType) => {
    const isValidType = file.type.startsWith("image/")
    const isValidSize = file.size / 1024 / 1024 <= 5

    if (!isValidType) {
      return t("The file must be an image")
    }

    if (!isValidSize) {
      return t("Maximum image size 5MB")
    }
    return null
  }

  const beforeUpload = (file: FileType) => {
    const error = validateImage(file)

    if (error) {
      setImageError(error)
      return false
    }
    setImageError(null)
    setImage(file)
    return false
  }

  const uploadButton = (
    <div className="upload">
      <div className="avatar">
        <Image src={avatar} alt={t("Avatar")} />
      </div>
      <button type="button" className="flexCenter">
        <Image src={addIcon} alt={t("Add")} />
        <span>{t("Add image")}</span>
      </button>
    </div>
  )

  return (
    <Form.Item help={imageError} validateStatus={imageError ? "error" : undefined} className="imagePicker">
      <Upload name="avatar" showUploadList={false} beforeUpload={beforeUpload}>
        {image ? (
          <div className="upload">
            <div className="avatar">
              <img
                className="img"
                src={typeof image === "string" ? image : URL.createObjectURL(image)}
                alt={t("Avatar")}
              />
            </div>
            <button type="button" className="flexCenter">
              <Image src={addIcon} alt={t("Add")} />
              <span>{t("Change image")}</span>
            </button>
          </div>
        ) : (
          uploadButton
        )}
      </Upload>
    </Form.Item>
  )
}

export default ImagePicker
