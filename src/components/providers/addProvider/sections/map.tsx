import { useState, useRef, useEffect, SetStateAction, Dispatch } from "react"

// Components
import Image from "next/image"
import { Input, Modal } from "antd"
import ButtonS2 from "@/components/tools/buttons/buttonS2"
import { Autocomplete, GoogleMap, LoadScript, Marker } from "@react-google-maps/api"

// Icons
import searchIcon from "../../../../../public/icons/mapSearch.svg"
import closeIcon from "../../../../../public/icons/closeIcon.svg"
import pin from "../../../../../public/icons/pinIcon.svg"

// Types
import { ConfirmedPlace } from "@/utils/types"
import { getCountryFromCoords } from "@/utils/getCurrentCountry"
import { useTranslations } from "next-intl"

const center = {
  lat: 24.7136,
  lng: 46.6753,
}

const Map: React.FC<{ setConfirmedPlace: Dispatch<SetStateAction<ConfirmedPlace | null>> }> = ({
  setConfirmedPlace,
}) => {
  const t = useTranslations("Providers")

  const [showMap, setShowMap] = useState(false)
  const [markerPosition, setMarkerPosition] = useState(center)
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null)

  const containerStyle = {
    width: "100%",
    height: 500,
    borderRadius: "22px",
  }

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          setMarkerPosition({ lat: latitude, lng: longitude })
        },
        (error) => {
          console.error("Error getting current location:", error)
        }
      )
    } else {
      console.error("Geolocation is not supported by this browser.")
    }
  }

  const handlePlaceChanged = () => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace()

      if (place?.geometry && place?.geometry.location) {
        const newLocation = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng(),
        }

        setMarkerPosition(newLocation)
      }
    }
  }

  const confirmLocation = async () => {
    const location = await getCountryFromCoords(markerPosition.lat, markerPosition.lng, true)

    setConfirmedPlace({ ...markerPosition, location: location })

    setShowMap(false)
  }

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setMarkerPosition({ lat: latitude, lng: longitude })
          const location = await getCountryFromCoords(latitude, longitude, true)
          setConfirmedPlace({ lat: latitude, lng: longitude, location: location })
        },
        (error) => {
          console.error("Error getting current location:", error)
        }
      )
    } else {
      console.error("Geolocation is not supported by this browser.")
    }
  }, [])

  return (
    <>
      <button className="mapBtn flexBetween" onClick={() => setShowMap(true)}>
        <span>{t("Locate advertiser on map")}</span>
        <Image src={pin} alt={t("Locate advertiser on map")} />
      </button>

      <Modal title={false} footer={false} open={showMap} className="modalS3" centered>
        <div className="head flexCenter">
          <button onClick={() => setShowMap(false)}>
            <Image src={closeIcon} alt={t("Close")} />
          </button>
          <h2>{t("Locate on map")}</h2>
        </div>
        <LoadScript googleMapsApiKey="AIzaSyDaUvx2ThoZrlbDjfm3FyA3gnljkVh6RjU" libraries={["places"]}>
          <Autocomplete
            className="search"
            onLoad={(ref) => (autocompleteRef.current = ref)}
            onPlaceChanged={handlePlaceChanged}
          >
            <Input
              placeholder={t("Find your location")}
              onChange={() => handlePlaceChanged()}
              prefix={<Image src={searchIcon} alt={t("Find your location")} />}
            />
          </Autocomplete>
          <button className="confirmBtn" onClick={getCurrentLocation}>
            {t("Locate me")}
          </button>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={markerPosition}
            zoom={15}
            options={{
              disableDefaultUI: false,
              zoomControl: false,
              mapTypeControl: false,
              fullscreenControl: false,
            }}
          >
            <Marker position={markerPosition} />
          </GoogleMap>
        </LoadScript>

        <div className="actions">
          <ButtonS2 title={t("Save location")} onclick={confirmLocation} />
        </div>
      </Modal>
    </>
  )
}

export default Map
