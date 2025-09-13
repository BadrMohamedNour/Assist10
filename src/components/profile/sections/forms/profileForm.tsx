"use client"

import { useEffect, useState } from "react"

// Components
import Image from "next/image"
import { Button, DatePicker, Form, Input } from "antd"
import ImagePicker from "./sections/imagePicker"
import DeleteModal from "./sections/deleteModal"
import IntlTelInput from "intl-tel-input/react"

// Style
import "intl-tel-input/build/css/intlTelInput.css"

// Types
import { FieldType } from "@/utils/types"
import type { DatePickerProps, FormProps } from "antd"

// Icons
import calenderIcon from "../../../../../public/icons/calenderIcon.svg"

// Hooks
import Cookies from "js-cookie"
import "dayjs/locale/ar"
import localeAr from "antd/es/date-picker/locale/ar_EG"
import localeEn from "antd/es/date-picker/locale/en_US"
import dayjs from "dayjs"
import axios from "@/lib/axios"
import { handleFormErrors } from "@/utils/handleFormError"
import { ar, en } from "intl-tel-input/i18n"
import { useLocale, useTranslations } from "next-intl"
import Success from "@/components/tools/popup/success"

const ProfileForm: React.FC = () => {
  const t = useTranslations("Profile")
  const locale = useLocale()

  const [form] = Form.useForm()
  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [number, setNumber] = useState<string | null>(null)
  const [errorCode, setErrorCode] = useState<number | null>(null)
  const [image, setImage] = useState<File | null>()
  const [dateOfBirth, setDateOfBirth] = useState()
  const [loading, setLoading] = useState(false)
  const [showPopUp, setShowPopUp] = useState(false)

  const errorMap = [
    t("Invalid phone number"),
    t("Country code is incorrect"),
    t("The phone number is too short"),
    t("The phone number is too long"),
  ]

  const handleDateChange: DatePickerProps["onChange"] = (_, dateString: any) => {
    setDateOfBirth(dateString)
  }

  const onFinish: FormProps<FieldType>["onFinish"] = () => {
    form
      .validateFields()
      .then(async (values) => {
        setLoading(true)

        const formData = new FormData()

        // Append form values to FormData
        for (const key in values) {
          formData.append(key, values[key])
        }

        // Convert image URL to File if needed
        let fileToUpload = image

        if (typeof image === "string") {
          try {
            const response = await fetch(image)
            const blob = await response.blob()
            fileToUpload = new File([blob], "avatar.jpg", { type: blob.type })
          } catch (error) {
            console.error("Error converting image URL to file:", error)
          }
        }

        // Append the uploaded file
        if (fileToUpload) {
          formData.append("avatar", fileToUpload)
        }

        // Append Phone number
        if (number) {
          formData.append("phone", number)
        }

        // Append the date Of Birth
        if (dateOfBirth) {
          formData.append("dob", dateOfBirth)
        }

        axios
          .post("/profile/edit", formData)
          .then(({ data }) => {
            Cookies.set("AUser", JSON.stringify({ ...data.data, avatar: data.data.image }))
            setShowPopUp(true)
          })
          .catch((errors) => {
            handleFormErrors(form, errors)
          })
          .finally(() => {
            setLoading(false)
          })
      })
      .catch((errorInfo) => {
        console.error("Validation failed:", errorInfo)
      })
  }

  useEffect(() => {
    const profile = Cookies.get("AUser")
    const userInfo = profile && JSON.parse(profile)

    if (userInfo) {
      form.setFieldsValue({
        name: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
        birth_date: userInfo.dob ? dayjs(userInfo.dob, "YYYY-MM-DD") : null,
      })
      setNumber(userInfo.phone)
      setDateOfBirth(userInfo.dob)
      setImage(userInfo.avatar)
    }
  }, [])

  return (
    <>
      <Form
        form={form}
        name="profile"
        layout="vertical"
        labelCol={{ span: 8 }}
        onFinish={onFinish}
        autoComplete="off"
        className="formS1"
      >
        <ImagePicker image={image} setImage={setImage} />

        <Form.Item<FieldType>
          label={t("Name")}
          name="name"
          rules={[{ required: true, message: t("You must enter your username") }]}
        >
          <Input placeholder={t("Write your name")} />
        </Form.Item>

        <Form.Item<FieldType> label={t("Email")} name="email">
          <Input disabled />
        </Form.Item>

        <Form.Item<FieldType>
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

        <Form.Item
          required
          label={t("Your date of birth")}
          name="birth_date"
          rules={[
            {
              validator: (_, value) => {
                if (!value) {
                  return Promise.reject(t("You must select a date of birth"))
                }
                const now = dayjs() // Current date
                const diffYears = now.diff(value, "year") // Difference in years
                if (diffYears < 18) {
                  return Promise.reject(t("Registration is not possible for those under 18"))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <DatePicker
            locale={locale === "ar" ? localeAr : localeEn}
            onChange={handleDateChange}
            format="YYYY-MM-DD"
            placeholder={t("Select date")}
            className="datePicker"
            suffixIcon={<Image src={calenderIcon} alt={t("Date")} />}
          />
        </Form.Item>

        <DeleteModal />

        <Button className="submitButton" htmlType="submit" loading={loading}>
          {t("Save")}
        </Button>
      </Form>

      <Success
        title={t("Profile updated successfully")}
        description={t("Your profile has been updated successfully")}
        showPopUp={showPopUp}
        closePopUp={() => setShowPopUp(false)}
      />
    </>
  )
}

export default ProfileForm
