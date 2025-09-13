import animationData from "./loading.json"

// Components
import Lottie from "lottie-react"

const LoadingScreen = () => {
  return (
    <div className="loading loadingScreen">
      <Lottie animationData={animationData} loop={true} />
    </div>
  )
}

export default LoadingScreen
