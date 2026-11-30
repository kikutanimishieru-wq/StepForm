"use client"

import { useRef } from "react"
import { Input } from "../ui/input"

import { ImageUploadPreview } from "./ImageUploadPreview"
import { Button } from "../ui/button"
import { Shrink, UploadCloud } from "lucide-react"

type ImageUploadProps = {
    triggerFile: ()=> void
}


export const ImageUpload = ({triggerFile}: ImageUploadProps) => {

   
  

    


  return (
    <div className="" onClick={triggerFile}>
        <Button
          type="button"
          className="border-[#d8c1f459] bg-[#110c1861] w-374px h-119px border border-dashed px-4 py-6 text-center"
        
        
        >
        <span className="grid mb-3 rounded-full size-9 place-items-center bg-[#c5a6ff]/10 text-[#c5a6ff]">
            <UploadCloud className="shrink-0" size={18}/>
        </span>

        <span className="text-xs font-semibold, text-[#c5a6ff] ">
          Choose a photo
        </span>


        </Button>
        

      
      
    
    </div>
  )
}