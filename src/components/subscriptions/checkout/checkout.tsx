"use client"

import { useEffect } from "react"

// Style
import style from "./styles/checkoutComponent.module.scss"

// Components
import { Col, Row } from "antd"
import PlanSection from "./sections/planSection"
import SubscribtionForm from "./sections/subscribtionForm"

// Hooks
import { useParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import type { AppDispatch } from "@/store/store"

// Thunks
import { getPackages } from "@/store/slices/packages/packagesSlice"

const CheckoutComponent: React.FC = () => {
  const t = useTranslations("Subscriptions")

  const { packages, loading } = useSelector((state: { packages: any }) => state.packages)

  const type = useParams().type as string
  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getPackages())
  }, [])

  return (
    <main className={`${style.checkoutComponent}`}>
      <div className="container">
        <section className="pageHead">
          <h1>{t("Subscribe to the")}”Premium”</h1>
          <h2>{type === "yearly" ? t("Yearly") : t("Monthly")}</h2>
        </section>

        <section>
          <Row gutter={[20, 20]}>
            <Col lg={8}>
              <PlanSection plan={packages[type]?.[0]} type={type} />
            </Col>
            <Col lg={16}>
              <SubscribtionForm plan={packages[type]?.[0]} type={type} />
            </Col>
          </Row>
        </section>
      </div>
    </main>
  )
}

export default CheckoutComponent
