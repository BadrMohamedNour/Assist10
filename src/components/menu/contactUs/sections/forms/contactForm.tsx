"use client"

// Components
import Success from "@/components/tools/popup/success"
import { Button, Form, Input } from "antd"

// Types
import { FieldType } from "@/utils/types"
import type { FormProps } from "antd"

// Hooks
import axios from "@/lib/axios"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { handleFormErrors } from "@/utils/handleFormError"

const ContactForm: React.FC = () => {
  const t = useTranslations("ContactUs")

  const [form] = Form.useForm()
  const [loading, setLoading] = useState<boolean>(false)
  const [showPopUp, setShowPopUp] = useState<boolean>(false)
  const [submittable, setSubmittable] = useState<boolean>(false)
  let closePopUp: any = null
  const values = Form.useWatch([], form)

  const onFinish: FormProps<FieldType>["onFinish"] = () => {
    form
      .validateFields()
      .then((values) => {
        setLoading(true)

        axios
          .post("/web/contactus", values)
          .then(() => {
            setLoading(false)
            setShowPopUp(true)
            form.resetFields()

            closePopUp = setTimeout(() => {
              setShowPopUp(false)
            }, 2000)
          })
          .catch((errors) => {
            handleFormErrors(form, errors)
          })
      })
      .catch((errorInfo) => {
        console.error("Validation failed:", errorInfo)
      })
  }

  useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then(() => {
        setSubmittable(true)
      })
      .catch(() => setSubmittable(false))

    return clearTimeout(closePopUp)
  }, [form, values])

  return (
    <>
      <Form
        form={form}
        name="contact-us"
        layout="vertical"
        labelCol={{ span: 8 }}
        onFinish={onFinish}
        autoComplete="off"
        className="formS1"
      >
        <Form.Item<FieldType>
          label={t("Your email")}
          name="email"
          rules={[{ required: true, message: t("Please enter a valid email address!"), type: "email" }]}
        >
          <Input placeholder={t("Enter your email")} />
        </Form.Item>

        <div>
          <Form.Item<FieldType>
            label={t("Your message")}
            name="message"
            rules={[{ required: true, message: t("Please write your message!") }]}
          >
            <Input.TextArea placeholder={t("Write us a message")} />
          </Form.Item>
          <p>{t("Please write your message in detail so we can help you")}</p>
        </div>

        <Button className="submitButton" htmlType="submit" disabled={!submittable} loading={loading}>
          {t("Send")}
        </Button>
      </Form>

      <Success
        title={t("Your message was received successfully")}
        description={t("Your email will be replied to as soon as possible")}
        showPopUp={showPopUp}
        closePopUp={() => setShowPopUp(false)}
        height={256}
        width={520}
      />
    </>
  )
}

export default ContactForm
