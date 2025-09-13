// Style
import "stories-react/dist/index.css"

// Components
import Image from "next/image"
import Stories from "stories-react"

// Icons
import backArrowIconsS2 from "../../../../../../../../public/icons/backArrowIconsS2.svg"

// Hooks
import { useState } from "react"
import { useTranslations } from "next-intl"

const StoryCarousel: React.FC<{
  setShowStory: React.Dispatch<React.SetStateAction<boolean>>
  stories: any[]
}> = ({ setShowStory, stories }): JSX.Element => {
  const t = useTranslations("Common")

  const [currentIndex, setCurrentIndex] = useState(0)

  const goToNextStory = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setShowStory(false) // Close the story carousel if on the last story
    }
  }

  const goToPreviousStory = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <div className="storyCarousel">
      <button
        className="rotate"
        onClick={goToPreviousStory}
        disabled={currentIndex === 0}
        // Disable if it's the last story
      >
        <Image src={backArrowIconsS2} alt={t("Previous")} />
      </button>
      <Stories
        width="400px"
        height="700px"
        stories={stories.map((story) => ({ type: story.type, url: story.path }))}
        onAllStoriesEnd={() => setShowStory(false)}
        currentIndex={currentIndex} // Set the current story index
        onStoryChange={(index: any) => setCurrentIndex(index)}
      />
      <button onClick={goToNextStory} disabled={currentIndex === stories.length - 1}>
        <Image src={backArrowIconsS2} alt={t("Next")} />
      </button>
    </div>
  )
}

export default StoryCarousel
