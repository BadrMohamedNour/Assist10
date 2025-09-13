// Components
import { Col, Row } from "antd"
import News from "@/components/tools/news/news"
import Heading from "@/components/tools/heading/heading"

// Types
import { NewsSectionProps } from "@/utils/types"

const NewsSection: React.FC<NewsSectionProps> = ({ title, path, news }): JSX.Element => {
  return (
    <section className="newsSection">
      {title && <Heading title={title} path={path} />}

      <Row gutter={[16, 16]}>
        {news?.map((item, i) => (
          <Col key={i} xs={8} xl={{ span: 6 }}>
            <News {...item} />
          </Col>
        ))}
      </Row>
    </section>
  )
}

export default NewsSection
