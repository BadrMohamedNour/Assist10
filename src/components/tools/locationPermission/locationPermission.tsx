// Components
import Image from "next/image"
import ButtonS2 from "../buttons/buttonS2"

// Style
import style from "./styles/locationPermission.module.scss"

// Icons
import mapPin from "../../../../public/icons/mapPin.svg"

// Types
import { Location } from "@/utils/types"

// Hooks
import { useTranslations } from "next-intl"

type LocationPermissionProps = {
  getLocation: ({ lat, lng }: Location) => void
}

const LocationPermission: React.FC<LocationPermissionProps> = ({ getLocation }) => {
  const t = useTranslations("Coupons")

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          getLocation({ lat: latitude, lng: longitude })
        },
        (error) => {
          console.error("Error getting current location:", error)
        }
      )
    } else {
      console.error("Geolocation is not supported by this browser.")
    }
  }

  return (
    <div className={style.locationPermission}>
      <div className="icon">
        <Image src={mapPin} alt={t("Location")} />
      </div>
      <p>{t("You must allow the app to access your current location to display coupons near your location")}</p>

      <ButtonS2 title={t("Share Location")} onclick={getCurrentLocation} />
    </div>
  )
}

export default LocationPermission
