import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useController } from "react-hook-form";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "../ui/button";

export const PasswordInput = ({ control, name }: RegisterationFieldProps) => {
  const { field, fieldState } = useController({ control, name });
  const isPassword = name === "password";

  return (
    <Field className={fieldState.invalid ? "text-[#ff92a7] gap-2" : "gap-2"}>
      <FieldLabel htmlFor="username">
        {isPassword ? "Password" : "Confirm password "}
      </FieldLabel>

      <div className="relative">
        <Lock className="absolute left-3.5 top-2 size-4  text-[#c3b7d4]" />
        <Input
          id={field.name}
          {...field}
          placeholder={
            isPassword
              ? "Create a strong password"
              : " Enter your password again"
          }
          className="px-10"
        />

        <Button type="button" variant="ghost" className="absolute">
          <EyeOff />
          <Eye />
        </Button>
      </div>

      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  );
};
