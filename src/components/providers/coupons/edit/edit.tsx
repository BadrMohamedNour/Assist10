"use client"

import { useEffect, useState } from "react"

// Components
import Image from "next/image"
import ConfirmModal from "./sections/modals/confirmModal"
import DoneModal from "./sections/modals/doneModal"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import Loading from "@/components/tools/loading/loading"
import ImageCroper from "@/components/providers/sections/imageCroper"
import HangModal from "./sections/modals/hangModal"
import Approved from "./sections/approved"
import Refused from "./sections/refused"

import { Col, DatePicker, Form, Input, Radio, Row, Select, Upload } from "antd"

// Icons
import chevronDown from "../../../../../public/icons/chevronDown.svg"
import calenderIcon from "../../../../../public/icons/calenderIcon.svg"
import uploader from "../../../../../public/images/uploaderS2.svg"
import backArrowIcon from "../../../../../public/icons/backArrowIcon.svg"

// Types
import type { DatePickerProps, GetProp, UploadProps } from "antd"
type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0]
import { StepProps } from "@/utils/types"
import { AppDispatch } from "@/store/store"

// Hooks
import { useLocale, useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"
import localeAr from "antd/es/date-picker/locale/ar_EG"
import localeEn from "antd/es/date-picker/locale/en_US"
import Cookies from "js-cookie"
import dayjs from "dayjs"

// Thunks
import { getCouponThunk, resumeCouponThunk, setAdvForm } from "@/store/slices/provider/providerSlice"
import { getCategories } from "@/store/slices/categories/categoriesSlice"
import PageS1 from "@/components/tools/pageS1/pageS1"
import { useParams } from "next/navigation"
import Link from "next/link"

const EditCouponComponent: React.FC<StepProps> = ({ prev, next }) => {
  const t = useTranslations("Providers")
  const locale = useLocale()

  const { categories, loading } = useSelector((state: { categories: any }) => state.categories)
  const { id }: { id: string } = useParams()

  const AProvider = (() => {
    const provoderCookie = Cookies.get("AProvider")
    return provoderCookie ? JSON.parse(provoderCookie) : null
  })()

  const [imageType, setImageType] = useState<"cover" | "ad" | null>(null)
  const [showCrop, setShowCrop] = useState(false)
  const [image, setImage] = useState<string | null>()

  const [coverImage, setCoverImage] = useState<File | null>(null)
  const [coverImageError, setCoverImageError] = useState<string | null>(null)

  const [index, setIndex] = useState<number>(0)
  const [adImages, setAdImages] = useState<(File | null)[]>([null, null, null, null])
  const [adImageErrors, setAdImageErrors] = useState<string | null>(null)

  const [form] = Form.useForm()
  const [date, setDate] = useState<string>("")

  const [status, setStatus] = useState("")
  const [type, setType] = useState("")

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
  const renderUpload = (
    file: File | null,
    error: string | null,
    beforeUpload: UploadProps["beforeUpload"],
    index: number
  ) => (
    <Upload className="lg" listType="picture" beforeUpload={beforeUpload} showUploadList={false} key={index}>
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

  const getTitleByStatus = (status: string) => {
    switch (status) {
      case "Accepted":
        return t("Accepted Advertisement")
      case "Current":
        return t("Current Advertisement")
      case "Suspended":
        return t("Suspended Advertisement")
      case "Expired":
        return t("Expired Advertisement")
      case "Rejected":
        return t("Rejected Advertisement")
      default:
        return t("New Advertisement")
    }
  }

  const renderActionButton = () => {
    switch (status) {
      case "Accepted":
        return <Approved />
      case "Current":
        return <HangModal />
      case "Suspended":
        return <ButtonS2 title={t("Resume ad")} onclick={resumeAd} />
      case "Rejected":
        return (
          <>
            <Refused />
            <ButtonS2 title={t("Edit ad")} onclick={onFinish} />
          </>
        )
      case "Expired":
        return <ButtonS2 title={t("Re-advertise")} onclick={onFinish} />
      default:
        return <ButtonS2 title={t("Edit ad")} onclick={onFinish} />
    }
  }

  const resumeAd = () => {
    dispatch(resumeCouponThunk({ id: id, email: AProvider.email })).then(() => {
      window.location.reload()
    })
  }

  const onFinish = () => {
    form.validateFields().then((values) => {
      const formData = new FormData()

      // Append form values to FormData
      for (const key in values) {
        formData.append(key, values[key])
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

      if (status === "Expired") {
        dispatch(setAdvForm(formData))

        if (next) {
          next()
        }
      } else {
        // dispatch()
      }
    })
  }

  useEffect(() => {
    dispatch(getCouponThunk({ id: id, email: AProvider.email }))
      .unwrap()
      .then((response) => {
        dispatch(getCategories({ type: response.type }))
        console.log(response)
        form.setFieldsValue({
          title_ar: response.title,
          title_en: response.title,
          description_ar: response.description,
          description_en: response.description,
          category: response.category,
          has_store: response.has_store,
          price_before: response.price_before,
          price: response.price,
          count: response.count,
          url_name: response.url_name,
          url: response.url,
          // has_store: response.has_store,
          // validation_period: dayjs(response.validation_period.split(" ")[0], "YYYY-MM-DD"),
        })

        setStatus(response.status)
        setType(response.type)
        setCoverImage(response.cover_image)
        setAdImages(response.cover_image)
        // setDate(response.validation_period.split(" ")[0])
      })
  }, [id])

  console.log(loading, id)

  return (
    <PageS1>
      {loading ? (
        <Loading />
      ) : (
        <div className="providersContent">
          <div className="head flexCenter">
            <Link className="back" href="/providers/coupons">
              <Image src={backArrowIcon} alt="back" />
            </Link>

            <h1>{getTitleByStatus(status)}</h1>

            <ConfirmModal id={id} warning={!["Accepted", "Suspended", "Current", "Pending"].includes(status)} />
          </div>
          <Form
            form={form}
            name="serviceProvider"
            layout="vertical"
            autoComplete="off"
            disabled={["Accepted", "Suspended", "Current"].includes(status)}
          >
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
                    suffixIcon={<Image src={chevronDown} alt="اختر" />}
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
                  {renderUpload(coverImage, coverImageError, handleCoverUpload, 5)}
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
                    {adImages?.map((image, index) => renderUpload(image, null, handleAdImageUpload(index), index))}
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
                  name="validation_period"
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

              <Col xs={24}>
                <Form.Item
                  label={t(
                    "Would you like to send discount codes to your email so you can put them in your online store (for online store owners)?"
                  )}
                  name="has_store"
                  rules={[
                    { required: true, message: t("You must choose whether to send discount codes to your email") },
                  ]}
                >
                  <Radio.Group defaultValue={1}>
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
                <Form.Item label={t("Link Name")} name="url_name">
                  <Input placeholder={t("Subscribe now")} />
                </Form.Item>
              </Col>

              <Col xs={24} md={16}>
                <Form.Item label={t("Add link")} name="url">
                  <Input placeholder="www.gym.com" />
                </Form.Item>
              </Col>
            </Row>
          </Form>

          <div className="actions flexCenter">{renderActionButton()}</div>
        </div>
      )}

      {/* <DoneModal showDone={showDone} setShowDone={setShowDone} status={status} /> */}

      <ImageCroper
        image={image}
        showCrop={showCrop}
        setShowCrop={setShowCrop}
        setCroppedImage={imageType === "cover" ? setCoverImage : setAdImage}
      />
    </PageS1>
  )
}

export default EditCouponComponent
