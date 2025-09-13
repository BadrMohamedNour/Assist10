// Components
import { Form, Input } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"

// Types
import { StepProps } from "@/utils/types"
import { useTranslations } from "next-intl"

const Step1: React.FC<StepProps> = ({ next, loading }) => {
  const t = useTranslations("Providers")

  return (
    <div>
      <Form.Item
        required
        label={t("Enter your email")}
        name="email"
        rules={[
          { required: true, message: t("You must enter an email") },
          { type: "email", message: t("Must be a valid email") },
        ]}
      >
        <Input />
      </Form.Item>

      <div className="actions flexCenter">
        <ButtonS2 title={t("Next")} onclick={next} loading={loading} />
      </div>
    </div>
  )
}

export default Step1
