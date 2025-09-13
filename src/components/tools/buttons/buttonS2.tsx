import style from "./styles/buttons.module.scss"
import { Button } from "antd"

type ButtonProps = {
  title: string
  onclick?: () => void
  loading?: boolean
  disabled?: boolean
  className?: string
}

const ButtonS2: React.FC<ButtonProps> = ({ title, onclick, loading, disabled, className }) => {
  return (
    <Button
      loading={loading}
      className={`${style.buttonS2} ${className ? style.prev : ""}`}
      onClick={onclick}
      disabled={disabled}
    >
      {title}
    </Button>
  )
}

export default ButtonS2
