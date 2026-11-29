import { useRef } from "react"
type ImageUpload = {
    triggerFile: ()=> void
}


export const ImageUpload = ({triggerFile}: ImageUpload) => {


  return (
    <div className="bg-red-500" onClick={triggerFile}>
      ImageUpload
    </div>
  )
}


