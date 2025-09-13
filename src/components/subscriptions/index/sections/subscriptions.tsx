// Components
import { Col, Row } from "antd"
import Details from "./details"
import Plans from "@/components/tools/plans/plans"

// Types
import { Packages, Subscriptions } from "@/utils/types"

const SubscriptionsSection: React.FC<{ packages: Packages; subscriptions: Subscriptions }> = ({
  packages,
  subscriptions,
}) => {
  return (
    <Row gutter={[45, 45]}>
      <Col lg={13}>
        <Details subscriptions={subscriptions} />
      </Col>
      <Col lg={9}>
        <div className="cardS1">
          <Plans packages={packages} />
        </div>
      </Col>
    </Row>
  )
}

export default SubscriptionsSection
