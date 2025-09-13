// Components
import { Col, Row } from "antd"
import FormSection from "./sections/formSection/formSection"
import BannerSection from "./sections/bannerSection"

// Style
import style from "./styles/loginComponent.module.scss"

const LoginComponent: React.FC = (): JSX.Element => {
  return (
    <div className={style.loginComponent}>
      <Row>
        <Col xs={24} md={13}>
          <FormSection />
        </Col>
        <Col xs={24} md={11}>
          <BannerSection />
        </Col>
      </Row>
    </div>
  )
}

export default LoginComponent
