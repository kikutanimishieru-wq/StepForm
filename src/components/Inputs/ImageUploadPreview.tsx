import { useRef } from "react"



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
    <div>
        <img ref= {attachImage} className="size-16 "/>

    <button
       onClick={triggerFile}>
     Choose Again
    </button>

    <button
        onClick ={removeFile}>
    X
    </button>


    </div>
  )
}

