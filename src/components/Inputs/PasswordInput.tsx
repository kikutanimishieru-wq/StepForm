import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useController } from "react-hook-form";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";

const invertVisibility = (previous: boolean) =>!previous

export const PasswordInput = ({ control, name }: RegisterationFieldProps) => {
  
  const [visible, setVisible] = useState(false);
  
  const { field, fieldState } = useController({ control, name });


  const isPassword = name === "password";

  const handleTogglePassword = () => setVisible(invertVisibility)

  return (
    <Field className={fieldState.invalid ? "text-[#ff92a7] gap-2" : "gap-2" }>
      <FieldLabel htmlFor="username">
        {isPassword ? "Password" : "Confirm password "}
      </FieldLabel>

      <div className="relative">
        <Lock className="absolute left-3.5 top-2 size-4  text-[#c3b7d4]" />
        <Input
          id={field.name}
          {...field}

          type={visible ? "text" : "password"}
          placeholder={
            isPassword
              ? "Create a strong password"
              : " Enter your password again"
          }
          className="px-10"
        />
        <Button type="button" variant="ghost" className="absolute  -translate-y-1/2 top-1/2 right-1 " onClick={handleTogglePassword}>
          {visible ? <EyeOff className="shirnk=0" size={16}  /> : <Eye className="shrink=0"  size={16}/>}
          </Button>
          
      </div>

      <FieldError id="{`${field.name}">{fieldState.error?.message}</FieldError>
    </Field>
  );
};
