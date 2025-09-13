// Icons
import favIcon from "../../../../../../public/icons/favIcon.png"
import closeIcon from "../../../../../../public/icons/closeIconS2.svg"

// Components
import { Modal } from "antd"
import Image from "next/image"
import StoryCarousel from "./storyCarousel/storyCarousel"

// Types
import { StoryProps } from "@/utils/types"

// Hooks
import { useState } from "react"
import { useTranslations } from "next-intl"

const Story: React.FC<StoryProps> = ({ id, name, image, page, title, page_id, url }): JSX.Element => {
  const t = useTranslations("Common")

  const [showStory, setShowStory] = useState(false)

  return (
    <>
      <button className="story" onClick={() => setShowStory(true)}>
        <div className="img">
          <Image src={image} alt={title} fill={true} />
        </div>
        <div className="title">{title}</div>
      </button>

      <Modal
        title={false}
        centered
        footer={false}
        open={showStory}
        onOk={() => setShowStory(false)}
        onCancel={() => setShowStory(false)}
        className="storyModal"
        destroyOnClose={true}
      >
        <div className="flexBetween">
          <Image src={favIcon} alt={t("Favorites")} />

          <button onClick={() => setShowStory(false)}>
            <Image src={closeIcon} alt={t("Close")} />
          </button>
        </div>
        <StoryCarousel story={{ type: url ? "video" : "image", url: url ? url : image }} setShowStory={setShowStory} />
      </Modal>
    </>
  )
}

export default Story
