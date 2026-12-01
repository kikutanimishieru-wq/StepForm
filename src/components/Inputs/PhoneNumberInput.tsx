import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input"
import { useController } from 'react-hook-form';
import { PhoneCallIcon } from "lucide-react";
export const PhoneNumbeInput = ({ control, name }: RegisterationFieldProps) => {
    const { field, fieldState } = useController({ control, name })  
  return (
   <Field className={fieldState.invalid?"text-[#FF92A7] gap-2":"gap-2"}>
      <FieldLabel htmlFor="username">Phone number</FieldLabel>
      <div className="relative">
           <PhoneCallIcon className="absolute left-3.5 top-2 size-4 "/>
          <Input id="username"
          {...field}
          placeholder={
            "99112233"
          }
          
          autoComplete="off" aria-invalid 
          className="px-10"/>
      
      </div>  
   
    
    
      <FieldError>{fieldState.error?.message }</FieldError>
    </Field>
  )
}

