"use client"

import { useEffect, useState } from "react"

// Style
import "intl-tel-input/build/css/intlTelInput.css"

// Components
import Image from "next/image"
import PageS1 from "@/components/tools/pageS1/pageS1"
import LangSwitcher from "../../tools/langSwitcher/langSwitcher"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import Map from "./sections/map"
import { Col, Form, Input, Row, Upload, UploadProps, GetProp } from "antd"
import IntlTelInput from "intl-tel-input/react"

// Icons && Images
import uploader from "../../../../public/images/uploader.svg"

// Types
import { ConfirmedPlace } from "@/utils/types"
type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0]
import { AppDispatch } from "@/store/store"

// Hooks
import Cookies from "js-cookie"
import { useForm } from "antd/es/form/Form"
import { useDispatch } from "react-redux"
import { useRouter } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import { ar, en } from "intl-tel-input/i18n"

// Thunks
import { addProviderThunk } from "@/store/slices/provider/providerSlice"
import ImageCroper from "../sections/imageCroper"

const AddProviderComponent: React.FC = () => {
  const t = useTranslations("Providers")
  const locale = useLocale()

  const [showCrop, setShowCrop] = useState(false)
  const [croppedImage, setCroppedImage] = useState<File | null>()
  const [image, setImage] = useState<string | null>()
  const [loading, setLoading] = useState<boolean>(false)
  const [imageError, setImageError] = useState<string | null>(null)
  const [confirmedPlace, setConfirmedPlace] = useState<ConfirmedPlace | null>(null)

  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [number, setNumber] = useState<string | null>(null)
  const [errorCode, setErrorCode] = useState<number | null>(null)
  const errorMap = [
    t("Invalid phone number"),
    t("Country code is incorrect"),
    t("The phone number is too short"),
    t("The phone number is too long"),
  ]

  const router = useRouter()
  const [form] = useForm()

  const dispatch = useDispatch<AppDispatch>()

  // Parse provider data from cookies
  const AProvider = (() => {
    const provoderCookie = Cookies.get("AProvider")
    return provoderCookie ? JSON.parse(provoderCookie) : null
  })()

  const beforeUpload = (file: FileType) => {
    const isValidType = file.type.startsWith("image/")
    const isValidSize = file.size / 1024 / 1024 <= 5 // Check if file is ≤ 5MB

    if (!isValidType) {
      setImageError(t("The file must be an image"))
      return false
    }

    if (!isValidSize) {
      setImageError(t("Maximum image size 5MB"))
      return false
    }

    setImageError(null)

    const reader = new FileReader()

    reader.onload = () => {
      setImage(reader.result as string)
      setShowCrop(true)
    }

    reader.readAsDataURL(file)

    return false
  }

  const onFinish = () => {
    form.validateFields().then((values) => {
      setLoading(true)

      const formData = new FormData()

      // Append form values to FormData
      for (const key in values) {
        formData.append(key, values[key])
      }

      // Append Phone number
      if (number) {
        formData.append("phone", number)
      }

      // Append lat and lng
      if (confirmedPlace) {
        formData.append("lat", confirmedPlace.lat.toString())
        formData.append("lon", confirmedPlace.lng.toString())

        if (confirmedPlace.location) {
          formData.append("location", confirmedPlace.location)
        }
      }

      // Append the uploaded image
      if (croppedImage) {
        formData.append("logo", croppedImage)
      }

      dispatch(addProviderThunk(formData)).then(() => {
        setLoading(false)
        router.push("/providers/coupons")
      })
    })
  }

  useEffect(() => {
    if (AProvider) {
      form.setFieldsValue({
        name: AProvider.name,
      })

      setNumber(AProvider.phone)
      setConfirmedPlace({ lat: AProvider.lat, lng: AProvider.lon, location: AProvider.location })
    }
  }, [])

  return (
    <PageS1>
      <div className="providersContent">
        <div className="head flexCenter">
          <h1>{t("Advertiser Data")}</h1>
          <LangSwitcher />
        </div>

        <Form form={form} name="addProvider" layout="vertical" autoComplete="off">
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Form.Item
                name="image"
                rules={[{ required: true, message: t("Logo or image must be entered") }]}
                help={imageError}
                validateStatus={imageError ? "error" : undefined}
              >
                <Upload listType="picture" beforeUpload={beforeUpload} showUploadList={false}>
                  {croppedImage ? (
                    <div className="flexCenter">
                      <img
                        src={URL.createObjectURL(croppedImage)}
                        alt="Uploaded Logo"
                        style={{ width: "100%", maxHeight: "200px", objectFit: "contain" }}
                      />
                      <label htmlFor="image">{t("Advertiser logo or image")}</label>
                    </div>
                  ) : (
                    <div className="flexCenter">
                      <Image src={uploader} alt={t("Advertiser logo or image")} />
                      <label htmlFor="image">{t("Advertiser logo or image")}</label>
                    </div>
                  )}
                </Upload>
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                required
                label={t("Advertiser Name")}
                name="name"
                rules={[{ required: true, message: t("You must enter the advertiser's name") }]}
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item
                label={t("Phone")}
                name="phone"
                rules={[
                  {
                    required: true,
                    message: t("Phone number required"),
                  },
                  {
                    validator: () => {
                      if (!isValid) {
                        return Promise.reject(new Error(errorMap[errorCode || 0] || t("Invalid phone number")))
                      }
                      return Promise.resolve()
                    },
                  },
                ]}
              >
                <IntlTelInput
                  initialValue={number || undefined}
                  onChangeNumber={(value) => {
                    setNumber(value)
                    form.setFieldsValue({ phone: value })
                  }}
                  onChangeValidity={setIsValid}
                  onChangeErrorCode={setErrorCode}
                  initOptions={{
                    i18n: {
                      ...((locale === "ar" ? ar : en) || {}),
                      oneSearchResult: "",
                      multipleSearchResults: "",
                      searchPlaceholder: t("Search"),
                      zeroSearchResults: t("No results to filter"),
                    },
                    initialCountry: "auto",
                    geoIpLookup: (callback) => {
                      fetch("https://ipapi.co/json")
                        .then((res) => res.json())
                        .then((data) => callback(data.country_code))
                        .catch(() => callback("sa"))
                    },
                    loadUtils: () => import("intl-tel-input/build/js/utils.js"),
                  }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={12}>
              <Form.Item label={t("Email")} name="email" initialValue={AProvider?.email ?? ""}>
                <Input disabled />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <span className="label">{t("Location on map")}</span>
              <Map setConfirmedPlace={setConfirmedPlace} />
            </Col>
          </Row>

          <div className="actions flexCenter">
            <ButtonS2 title={t("Next")} onclick={onFinish} loading={loading} />
          </div>
        </Form>
      </div>

      <ImageCroper image={image} showCrop={showCrop} setShowCrop={setShowCrop} setCroppedImage={setCroppedImage} />
    </PageS1>
  )
}

export default AddProviderComponent
