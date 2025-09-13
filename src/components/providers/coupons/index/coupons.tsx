"use client"

import { useState } from "react"

// Components
import PageS1 from "@/components/tools/pageS1/pageS1"
import Step1 from "./sections/step1"
import Step2 from "./sections/step2"

const AddCouponComponent: React.FC = (): JSX.Element => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isNew, setIsNew] = useState(true)

  const handleNext = () => {
    setCurrentStep(currentStep + 1)
  }

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0))
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Step1 isNew={isNew} setIsNew={setIsNew} next={handleNext} />
      case 1:
        return <Step2 prev={handlePrev} next={handleNext} />
      default:
        return null
    }
  }

  return (
    <PageS1>
      <div className="providersContent">{renderStep()}</div>
    </PageS1>
  )
}

export default AddCouponComponent
