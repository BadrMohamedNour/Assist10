// Style
import "react-image-crop/dist/ReactCrop.css"

// Components
import { Modal } from "antd"
import Image from "next/image"
import ReactCrop, { centerCrop, makeAspectCrop, Crop } from "react-image-crop"

// Hooks
import { useTranslations } from "next-intl"
import { useRef, useState } from "react"

// Icons
import close from "../../../../public/icons/closeIcon.svg"

function centerAspectCrop(mediaWidth: number, mediaHeight: number, aspect: number) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: "%",
        width: 90,
      },
      aspect,
      mediaWidth,
      mediaHeight
    ),
    mediaWidth,
    mediaHeight
  )
}

const ImageCroper: React.FC<any> = ({ image, showCrop, setShowCrop, setCroppedImage }) => {
  const t = useTranslations("Common")
  const [crop, setCrop] = useState<Crop>() // Square crop
  const [completedCrop, setCompletedCrop] = useState<any>()
  const imgRef = useRef<HTMLImageElement>(null)

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const { width, height } = e.currentTarget
    setCrop(centerAspectCrop(width, height, 1))
  }

  const croppedHandler = () => {
    if (imgRef.current && completedCrop) {
      const canvas = document.createElement("canvas")
      const scaleX = imgRef.current.naturalWidth / imgRef.current.width
      const scaleY = imgRef.current.naturalHeight / imgRef.current.height
      canvas.width = completedCrop.width
      canvas.height = completedCrop.height
      const ctx = canvas.getContext("2d")

      if (ctx) {
        ctx.drawImage(
          imgRef.current,
          completedCrop.x * scaleX,
          completedCrop.y * scaleY,
          completedCrop.width * scaleX,
          completedCrop.height * scaleY,
          0,
          0,
          completedCrop.width,
          completedCrop.height
        )

        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], "croppedImage.png", { type: blob.type })
            setCroppedImage(file)
          }
        })
      }
      setCrop(undefined)
      setCompletedCrop(undefined)
      setShowCrop(false)
    }
  }

  const closeCropper = () => {
    setCrop(undefined)
    setCompletedCrop(undefined)
    setShowCrop(false)
  }

  return (
    <Modal
      destroyOnClose
      width="auto"
      className="cropper"
      open={showCrop}
      onCancel={closeCropper}
      footer={null}
      centered
    >
      <button className="close" onClick={closeCropper}>
        <Image src={close} alt={t("Close")} />
      </button>
      {image && (
        <div className="content">
          <ReactCrop
            crop={crop}
            onChange={(_, percentCrop) => setCrop(percentCrop)}
            aspect={1 / 1}
            onComplete={(c) => setCompletedCrop(c)}
            locked
          >
            <img ref={imgRef} src={image} onLoad={onImageLoad} />
          </ReactCrop>
        </div>
      )}
      <button className="done" onClick={croppedHandler}>
        {t("Save")}
      </button>
    </Modal>
  )
}

export default ImageCroper
