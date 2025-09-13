import Link from "next/link"

import style from "./styles/heading.module.scss"

// Components
import ButtonS1 from "../buttons/buttonS1"

// Types
import { HeadingProps } from "@/utils/types"

const Heading: React.FC<HeadingProps> = ({ title, path }): JSX.Element => {
  return (
    <div className={`${style.heading} flexBetween`}>
      <h2>{title}</h2>

      {path && <ButtonS1 path={path} />}
    </div>
  )
}

export default Heading
