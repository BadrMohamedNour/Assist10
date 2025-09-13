"use client"

import { useState } from "react"

// Components
import { Form } from "antd"
import Step1 from "./sections/step1"
import Step2 from "./sections/step2"
import LangSwitcher from "../../tools/langSwitcher/langSwitcher"
import PageS1 from "@/components/tools/pageS1/pageS1"

// Types
import { AppDispatch } from "@/store/store"

// Hooks
import Cookies from "js-cookie"
import { useDispatch } from "react-redux"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"
import { getProvider } from "@/utils/getProvider"

// Thunks
import { verifyEmailThunk, verifyOtpThunk, resendOtpThunk } from "@/store/slices/provider/providerSlice"

const ProvidersComponent: React.FC = () => {
  const t = useTranslations("Providers")

  const AProvider = getProvider()
  const [form] = Form.useForm()
  const dispatch = useDispatch<AppDispatch>()
  const [current, setCurrent] = useState(0)
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const next = () => {
    form.validateFields().then(({ email }) => {
      setLoading(true)
      setEmail(email)

      dispatch(verifyEmailThunk({ email: email })).then(() => {
        setLoading(false)
        setCurrent(current + 1)
      })
    })
  }

  const prev = () => {
    setCurrent(current - 1)
  }

  const verify = () => {
    form.validateFields().then(({ code }) => {
      setLoading(true)
      dispatch(verifyOtpThunk({ email: email, code: code }))
        .unwrap()
        .then(({ data }) => {
          setLoading(false)

          Cookies.set("AProvider", JSON.stringify(data))

          if (data.status === "Active") {
            router.replace("/providers/coupons")
          } else {
            router.replace("/providers/add-provider")
          }
        })
        .catch(({ data }) => {
          setLoading(false)

          form.setFields([{ name: "code", errors: [data.message] }])
        })
    })
  }

  const resend = () => {
    dispatch(resendOtpThunk({ email: email }))
  }

  const steps = [
    { title: t("Welcome to Assist 10 advertising platform"), content: <Step1 next={next} loading={loading} /> },
    {
      title: t("Verification code"),
      content: <Step2 prev={prev} next={verify} resend={resend} email={email} loading={loading} />,
    },
  ]

  if (AProvider) {
    if (AProvider.name) {
      router.replace("/providers/coupons")
    } else {
      router.replace("/providers/add-provider")
    }
  }

  return (
    <PageS1>
      <div className="providersContent">
        <div className={`head flexCenter ${current === 0 ? "long" : ""}`}>
          <h1>{steps[current].title}</h1>
          <LangSwitcher />
        </div>

        <Form form={form} name="serviceProvider" layout="vertical" autoComplete="off">
          {steps[current].content}
        </Form>
      </div>
    </PageS1>
  )
}

export default ProvidersComponent
