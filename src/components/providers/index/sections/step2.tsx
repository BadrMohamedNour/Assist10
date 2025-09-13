// Components
import { Form, Input } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Types
import { StepProps } from "@/utils/types"

// Hooks
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"

const Step2: React.FC<StepProps> = ({ prev, next, resend, email, loading }) => {
  const t = useTranslations("Providers")

  const [time, setTime] = useState(120)
  const [isResendDisabled, setIsResendDisabled] = useState(true)

  useEffect(() => {
    if (time > 0) {
      const timer = setInterval(() => {
        setTime((prevTime) => prevTime - 1)
      }, 1000)

      setIsResendDisabled(true)

      return () => clearInterval(timer)
    } else {
      setIsResendDisabled(false)
    }
  }, [time])

  const formatTime = (time: number): string => {
    const minutes = Math.floor(time / 60)
    const seconds = time % 60
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }

  const handleResend = () => {
    setTime(120)
    setIsResendDisabled(true)
    if (resend) {
      resend()
    }
  }

  return (
    <div>
      <p>
        {t("Verification code has been sent to")}
        <span> {email}</span>
      </p>
      <span className="timer">{formatTime(time)}</span>
      <Form.Item required name="code" rules={[{ required: true, message: t("You must enter an email") }]}>
        <Input.OTP />
      </Form.Item>

      <button className="resendBtn" onClick={handleResend} disabled={isResendDisabled}>
        {t("Resend code")}
      </button>

      <div className="actions flexCenter">
        <ButtonS2 title={t("Next")} onclick={next} loading={loading} />
        <ButtonS2 title={t("Previous")} onclick={prev} className="prev" />
      </div>
    </div>
  )
}

export default Step2
