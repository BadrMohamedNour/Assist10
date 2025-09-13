// Icons
import logo from "../../../../../../../public/icons/favIcon.png"
import closeIcon from "../../../../../../../public/icons/closeIconS2.svg"

// Components
import { Modal } from "antd"
import Image from "next/image"
import StoryCarousel from "./storyCarousel/storyCarousel"

// Types
import { NewsStoryProps } from "@/utils/types"

// Hooks
import { useState } from "react"
import { useTranslations } from "next-intl"

const Story: React.FC<NewsStoryProps> = ({ id, name, thumbnail, media }): JSX.Element => {
  const t = useTranslations("Common")

  const [showStory, setShowStory] = useState(false)

  return (
    <>
      <button className="story" onClick={() => setShowStory(true)}>
        <div className="img">
          <Image src={thumbnail} alt={name} fill={true} />
        </div>
        <div className="title">{name}</div>
      </button>

      <Modal
        title={false}
        centered
        footer={false}
        open={showStory}
        onOk={() => setShowStory(false)}
        onCancel={() => setShowStory(false)}
        className="storyModal"
      >
        <div className="flexBetween">
          <Image src={logo} alt="Assist 10" />

          <button onClick={() => setShowStory(false)}>
            <Image src={closeIcon} alt={t("Close")} />
          </button>
        </div>
        <StoryCarousel stories={media} setShowStory={setShowStory} />
      </Modal>
    </>
  )
}

export default Story
