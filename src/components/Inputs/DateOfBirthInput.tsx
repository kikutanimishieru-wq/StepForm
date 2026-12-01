"use client"
import { format, parseISO, startOfToday, subYears } from "date-fns";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Calendar } from "../ui/calendar";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { useController } from "react-hook-form";
import { Button } from "../ui/button";
import { log } from "console";
import { useState } from "react";


const MIN_AGE = 13;
const latestBirthDate = () => {
  return subYears(startOfToday(), MIN_AGE)
  
}



export const DateOfBirthInput = ({ control, name }: RegisterationFieldProps) => {
  const {
    field: { onChange, value },
    fieldState
  } = useController({ control, name });

  const [open, setOpen] = useState(false);
  
  const handleOpenChange = (value: boolean) => {
    setOpen(value);
  }


    const handleSelect = (date: Date | undefined) => {
      if(!date) return
      onChange(date ? format(date, "yyyy-MM-dd") : "");
      setOpen(false)

    };
  
  const IsDataDisabled = (date: Date) => {
    return date > latestBirthDate()  || date< new Date(1900,0)
  }

    return (
      <Field className={fieldState.invalid?"text-[#FF92A7] gap-2":"gap-2"}>
        <FieldLabel htmlFor="username">Date of birth</FieldLabel>

        <Popover open={open} onOpenChange={handleOpenChange}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              className="rounded-[9px] border-[#d8c1f459]  bg-[#110c1861] h-11 w-full justify-start">
              <CalendarIcon />
                   {value ? format((value), "MMMM d, yyyy") : <span className="text-[#c3b7d4]">Choose your birthday</span>}
            </Button>
          </PopoverTrigger>

          <PopoverContent className=" w-auto bg-[#21152e] p-0  text-[#f6f2ff]" align="start">
            <Calendar
              mode="single"
              onSelect={handleSelect}
              endMonth={latestBirthDate()}
              startMonth={new Date(1900, 0)}
              disabled= {IsDataDisabled}

            
            />
          </PopoverContent>
        </Popover>

         <FieldError >{fieldState.error?.message}</FieldError>
      </Field>
    );
  };
