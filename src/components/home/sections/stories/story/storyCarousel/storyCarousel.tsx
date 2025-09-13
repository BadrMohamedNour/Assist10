// Style
import "stories-react/dist/index.css"

// Components
import Stories from "stories-react"

// Hooks
import { useState } from "react"

const StoryCarousel: React.FC<{
  setShowStory: React.Dispatch<React.SetStateAction<boolean>>
  story: { type: string; url: string }
}> = ({ setShowStory, story }): JSX.Element => {
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <div className="storyCarousel">
      <Stories
        width="400px"
        height="700px"
        stories={[story]}
        onAllStoriesEnd={() => setShowStory(false)}
        currentIndex={currentIndex} // Set the current story index
        onStoryChange={(index: any) => setCurrentIndex(index)}
      />
    </div>
  )
}

export default StoryCarousel
