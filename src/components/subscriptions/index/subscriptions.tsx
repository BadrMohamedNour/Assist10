"use client"

import { useEffect } from "react"

// Style
import style from "./styles/subscriptionsComponent.module.scss"

// Components
import Details from "./sections/details"
import Plans from "../../tools/plans/plans"
import Subscriptions from "./sections/subscriptions"
import NoSubscribtions from "./sections/noSubscribtions"

// Hooks
import { useTranslations } from "next-intl"
import { useDispatch, useSelector } from "react-redux"

// Types
import type { AppDispatch } from "@/store/store"

// Thunks
import { getPackages } from "@/store/slices/packages/packagesSlice"
import { getMySubscriptionsThunk } from "@/store/slices/subscriptions/subscriptionsSlice"

const SubscriptionComponent: React.FC = () => {
  const t = useTranslations("Subscriptions")

  const { packages, loading } = useSelector((state: { packages: any }) => state.packages)
  const { subscriptions } = useSelector((state: { subscriptions: any }) => state.subscriptions)

  const dispatch = useDispatch<AppDispatch>()

  useEffect(() => {
    dispatch(getPackages())
    dispatch(getMySubscriptionsThunk())
  }, [])

  return (
    <main className={`${style.subscriptionComponent}`}>
      <div className="container">
        <section className="pageHead">
          <h1>{t("Assist 10 Packages")}</h1>
          <p>
            {t(
              "Subscribe to Assist packages and get a huge number of discounts on services and products inside Kuwait"
            )}
          </p>
        </section>

        <section>
          {subscriptions.length === 0 && packages.length !== 0 ? (
            <div className="cardS1">
              <Plans packages={packages} />
            </div>
          ) : subscriptions.length !== 0 && packages.length !== 0 ? (
            <Subscriptions packages={packages} subscriptions={subscriptions} />
          ) : subscriptions.length !== 0 ? (
            <Details disabled subscriptions={subscriptions} />
          ) : (
            <NoSubscribtions />
          )}
        </section>
      </div>
    </main>
  )
}

export default SubscriptionComponent
