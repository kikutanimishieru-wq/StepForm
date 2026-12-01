import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input"
import { useRef } from "react";
import { useController } from "react-hook-form";
import { ImageUploadPreview } from "./ImageUploadPreview";
import { ImageUpload } from "./ImageUpload";
import { on } from "events";

export const ProfileImageInput = ({ control, name }: RegisterationFieldProps) => {
   const { field, fieldState } = useController({ control, name }) 

  const inputRef= useRef<HTMLInputElement>(null)
   const {onChange, value}= field
  
  const handleChange= (event: React.ChangeEvent<HTMLInputElement>)=> {
    const file=(event.target.files?.[0])
    if (!file) return;
    onChange(file);

    event.target.value= "";
    
  }

  const removeFile=()=> {
    onChange(undefined)
  }
  const triggerFile= ()=>{
    inputRef.current?.click()
  }
  
   return (
    <Field className={fieldState.invalid?"text-[#FF92A7] gap-2":"gap-2"}>
      <FieldLabel htmlFor="username">Profile photo</FieldLabel>
      <Input ref={inputRef} type="file" onChange={handleChange} hidden/>
      
      {value ? <ImageUploadPreview file= {value} triggerFile={triggerFile} removeFile={removeFile}/> : <ImageUpload triggerFile={triggerFile}/>}
      
      
       <FieldError>{fieldState.error?.message }</FieldError>
    </Field>
  )
}
