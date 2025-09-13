import animationData from "./loading.json"

// Components
import Lottie from "lottie-react"

const Loading = () => {
  return (
    <div className="loading">
      <Lottie animationData={animationData} loop={true} />
    </div>
  )
}

export default Loading
