import { useRef } from "react"
import { Button } from "../ui/button";



type ImageUploadPreviewProps= {
    file: File;
    triggerFile: ()=> void;
    removeFile: ()=>void;
};
export  const ImageUploadPreview = (
    {file, 
    triggerFile,
    removeFile
}: 
    ImageUploadPreviewProps) => {
  
  const attachImage= (element:HTMLImageElement| null)=> {
        if (!element) return

        const url= URL.createObjectURL(file)
        
        element.src= url;

        return ()=> URL.revokeObjectURL(url)
  }

    return (
        <div className="flex w-full items-center gap-4 rounded-xl border border-[#d8c1f459] bg-[#110c1861] px-4 py-4">
        <img
            ref={attachImage}
            alt="Profile photo preview"
            className="size-16 shrink-0 rounded-full object-cover"
        />

        <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
            <p className="w-full truncate text-sm font-medium" title={file.name}>
            {file.name}
            </p>

            <button
            type="button"
            onClick={triggerFile}
            className="cursor-pointer text-xs hover:underline"
            >
            Choose another photo
            </button>
        </div>

        <button
            type="button"
            onClick={removeFile}
            aria-label="Remove photo"
            className="grid size-8 shrink-0 cursor-pointer place-items-center text-xl"
        >
            ×
        </button>
        </div>
         



   
  )
}

