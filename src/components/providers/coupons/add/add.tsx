"use client"

import { useEffect, useState } from "react"

// Components
import Image from "next/image"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import { Col, DatePicker, Form, Input, Radio, Row, Select, Upload } from "antd"

// Icons & Images
import chevronDown from "../../../../../public/icons/chevronDown.svg"
import calenderIcon from "../../../../../public/icons/calenderIcon.svg"
import uploader from "../../../../../public/images/uploaderS2.svg"
import backArrowIcon from "../../../../../public/icons/backArrowIcon.svg"

// Types
import type { DatePickerProps, GetProp, UploadProps } from "antd"
import { AppDispatch } from "@/store/store"
type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0]

// Hooks
import { useLocale, useTranslations } from "next-intl"
import { useForm } from "antd/es/form/Form"
import { useDispatch, useSelector } from "react-redux"
import localeAr from "antd/es/date-picker/locale/ar_EG"
import localeEn from "antd/es/date-picker/locale/en_US"

// Actions
import { setAdvForm } from "@/store/slices/provider/providerSlice"

// Thunks
import { getCategories } from "@/store/slices/categories/categoriesSlice"
import ImageCroper from "../../sections/imageCroper"
import { useRouter } from "next/navigation"
import PageS1 from "@/components/tools/pageS1/pageS1"
import Link from "next/link"

const AddCouponComponent: React.FC = (): JSX.Element => {
  const t = useTranslations("Providers")
  const locale = useLocale()

  const router = useRouter()

  const { type } = useSelector((state: { serviceProvider: any }) => state.serviceProvider)
  const { categories } = useSelector((state: { categories: any }) => state.categories)

  const [imageType, setImageType] = useState<"cover" | "ad" | null>(null)
  const [showCrop, setShowCrop] = useState(false)
  const [image, setImage] = useState<string | null>()

  const [coverImage, setCoverImage] = useState<File | null>(null)
  const [coverImageError, setCoverImageError] = useState<string | null>(null)

  const [index, setIndex] = useState<number>(0)
  const [adImages, setAdImages] = useState<(File | null)[]>([null, null, null, null])
  const [adImageErrors, setAdImageErrors] = useState<string | null>(null)

  const [date, setDate] = useState<string>("")

  const [form] = useForm()

  const dispatch = useDispatch<AppDispatch>()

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

  // Handlers
  const handleCoverUpload: UploadProps["beforeUpload"] = (file) => {
    const error = validateImage(file)
    if (error) {
      setCoverImageError(error)
      return false
    }
    setCoverImageError(null)
    setImageType("cover")

    const reader = new FileReader()

    reader.onload = () => {
      setImage(reader.result as string)
      setShowCrop(true)
    }

    reader.readAsDataURL(file)

    return false
  }

  const handleAdImageUpload = (index: number) => (file: FileType) => {
    const error = validateImage(file)

    if (error) {
      setAdImageErrors(error)
      return false
    }

    setAdImageErrors(null)
    setImageType("ad")
    setIndex(index)

    const reader = new FileReader()

    reader.onload = () => {
      setImage(reader.result as string)
      setShowCrop(true)
    }

    reader.readAsDataURL(file)

    return false
  }

  const setAdImage = (file: FileType) => {
    const updatedImages = [...adImages]

    updatedImages[index] = file

    setAdImages(updatedImages)
  }

  const onDateChange: DatePickerProps["onChange"] = (_, dateString) => {
    if (typeof dateString === "string") {
      setDate(dateString)
    }
  }

  // Render Functions
  const renderUpload = (file: File | null, error: string | null, beforeUpload: UploadProps["beforeUpload"]) => (
    <Upload className="lg" listType="picture" beforeUpload={beforeUpload} showUploadList={false}>
      {file ? (
        <div className="flexCenter">
          <img
            src={URL.createObjectURL(file)}
            alt="Uploaded"
            style={{ width: "100%", maxHeight: "200px", objectFit: "contain" }}
          />
        </div>
      ) : (
        <div className="flexCenter">
          <Image src={uploader} alt={t("logo or image")} />
        </div>
      )}
    </Upload>
  )

  const handleFieldChange = (field: any) => {
    form.validateFields([field])
  }

  const onFinish = () => {
    form.validateFields().then((values) => {
      if (!adImages[0] || !adImages[1]) {
        form.setFields([
          {
            name: "ad_images",
            errors: [t("The first two images are required")],
          },
        ])
        return // Stop submission if validation fails
      }

      const formData = new FormData()

      // Append form values to FormData
      for (const key in values) {
        if (!["logo", "cover_image", "ad_images", "date"].includes(key)) {
          formData.append(key, values[key])
        }
      }

      // Append the uploaded image
      if (coverImage) {
        formData.append("logo", coverImage)
      }

      // Append the uploaded logo
      if (adImages) {
        for (let i = 0; i < adImages.length; i++) {
          if (adImages[i]) {
            formData.append(`image${i + 1}_ar`, adImages[i] as Blob)
          }
        }
      }

      // Append Validation Period
      if (date) {
        formData.append("validation_period", date)
      }

      // Append Type
      formData.append("type", type)

      formData.append("currency", "EGP")

      dispatch(setAdvForm(formData))

      router.push("/providers/payment")
    })
  }

  useEffect(() => {
    dispatch(getCategories({ type: type }))
  }, [])

  return (
    <PageS1>
      <div className="providersContent">
        <div className="head flexCenter">
          <Link className="back" href="/providers/coupons">
            <Image src={backArrowIcon} alt="back" />
          </Link>

          <h1>{type === "service" ? t("Service Information") : t("Product Information")}</h1>
        </div>

        <Form form={form} name="addCoupon" layout="vertical" autoComplete="off">
          <Row gutter={[24, 14]}>
            <Col xs={12}>
              <Form.Item
                required
                label={t("Product name in arabic")}
                name="title_ar"
                rules={[{ required: true, message: t("You must enter the product name") }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={12}>
              <Form.Item
                required
                label={t("Product name in English")}
                name="title_en"
                rules={[{ required: true, message: t("You must enter the product name") }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                label={t("Category")}
                name="category"
                rules={[{ required: true, message: t("You must select a category") }]}
              >
                <Select
                  options={categories?.map((category: any) => ({ value: category.id, label: category.name }))}
                  suffixIcon={<Image src={chevronDown} alt={t("Select")} />}
                />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                label={t("Advertising cover")}
                name="cover_image"
                rules={[{ required: true, message: t("You must enter the ad cover") }]}
                help={coverImageError}
                validateStatus={coverImageError ? "error" : undefined}
              >
                {renderUpload(coverImage, coverImageError, handleCoverUpload)}
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                label={t("Advertising pictures")}
                name="ad_images"
                rules={[{ required: true, message: t("You must enter advertisement images") }]}
                help={adImageErrors}
                validateStatus={adImageErrors ? "error" : undefined}
              >
                <div className="flexCenter">
                  {adImages.map((image, index) => renderUpload(image, null, handleAdImageUpload(index)))}
                </div>
              </Form.Item>
            </Col>

            <Col xs={12}>
              <Form.Item
                required
                label={t("Price before discount")}
                name="price_before"
                rules={[
                  { required: true, message: t("Price must be determined") },
                  { pattern: /^[0-9]+$/, message: t("Only numbers allowed") },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      const price = getFieldValue("price")
                      if (!value || parseFloat(value) > parseFloat(price) || !price) {
                        return Promise.resolve()
                      }
                      return Promise.reject(
                        new Error(t("The price before the discount must be bigger than the price before the discount"))
                      )
                    },
                  }),
                ]}
              >
                <Input placeholder="100" />
              </Form.Item>
            </Col>

            <Col xs={12}>
              <Form.Item
                required
                label={t("Price after discount")}
                name="price"
                rules={[
                  { required: true, message: t("Price must be determined") },
                  { pattern: /^[0-9]+$/, message: t("Only numbers allowed") },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      const priceBefore = getFieldValue("price_before")
                      if (!value || parseFloat(value) < parseFloat(priceBefore)) {
                        return Promise.resolve()
                      }
                      return Promise.reject(
                        new Error(t("The price after the discount must be less than the price before the discount"))
                      )
                    },
                  }),
                ]}
              >
                <Input placeholder="50" />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                required
                label={t("Number of coupons")}
                name="count"
                rules={[
                  { required: true, message: t("You must enter the number of coupons") },
                  { pattern: /^[1-9]+$/, message: t("Only numbers greater than zero are allowed") },
                ]}
              >
                <Input placeholder={t("Enter number of coupons")} />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                required
                label={t("Coupon expiry date")}
                name="date"
                rules={[{ required: true, message: t("You must select the coupon validity period") }]}
              >
                <DatePicker
                  locale={locale === "ar" ? localeAr : localeEn}
                  format="YYYY-MM-DD"
                  onChange={onDateChange}
                  placeholder={t("Select expiration date")}
                  suffixIcon={<Image src={calenderIcon} alt="" />}
                />
              </Form.Item>
            </Col>

            <Col lg={24}>
              <Form.Item
                label={t(
                  "Would you like to send discount codes to your email so you can put them in your online store (for online store owners)?"
                )}
                name="has_store"
                rules={[{ required: true, message: t("You must choose whether to send discount codes to your email") }]}
              >
                <Radio.Group>
                  <Radio value={1}>{t("Yes")}</Radio>
                  <Radio value={0}>{t("No")}</Radio>
                </Radio.Group>
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                required
                label={t("Product Description in Arabic")}
                name="description_ar"
                rules={[{ required: true, message: t("You must enter a product description") }]}
              >
                <Input.TextArea placeholder={t("Write product details")} showCount maxLength={300} />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                required
                label={t("Product Description in English")}
                name="description_en"
                rules={[{ required: true, message: t("You must enter a product description") }]}
              >
                <Input.TextArea placeholder={t("Write product details")} showCount maxLength={300} />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                label={t("Link Name")}
                name="url_name"
                rules={[
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value && getFieldValue("url")) {
                        return Promise.reject(new Error(t("Link Name is required")))
                      }
                      return Promise.resolve()
                    },
                  }),
                ]}
              >
                <Input placeholder={t("Subscribe now")} onChange={() => handleFieldChange("url")} />
              </Form.Item>
            </Col>

            <Col xs={24} md={16}>
              <Form.Item
                label={t("Add link")}
                name="url"
                rules={[
                  { type: "url", message: t("You must add a valid link") },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value && getFieldValue("url_name")) {
                        return Promise.reject(new Error(t("Link is required")))
                      }
                      return Promise.resolve()
                    },
                  }),
                ]}
              >
                <Input placeholder="www.gym.com" onChange={() => handleFieldChange("url_name")} />
              </Form.Item>
            </Col>
          </Row>

          <div className="actions flexCenter">
            <ButtonS2 title={t("Next")} onclick={onFinish} />
            <Link href="/providers/coupons">{t("Previous")}</Link>
          </div>
        </Form>

        <ImageCroper
          image={image}
          showCrop={showCrop}
          setShowCrop={setShowCrop}
          setCroppedImage={imageType === "cover" ? setCoverImage : setAdImage}
        />
      </div>
    </PageS1>
  )
}

export default AddCouponComponent
