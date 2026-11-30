import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input"
import { useController } from "react-hook-form";

export const EmailInput = ({ control, name }: RegisterationFieldProps) => {
  const {field, fieldState} =useController({control, name})
  
  return (
   <Field>
      <FieldLabel htmlFor="{name}">Email Address</FieldLabel>
      <Input
        id="username"
        {...field}
        placeholder="you@example.com" autoComplete="off" aria-invalid />
      <FieldError>{fieldState.error?.message }</FieldError>
    </Field>
  )
}
