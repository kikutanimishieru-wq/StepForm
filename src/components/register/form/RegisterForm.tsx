"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Stepper } from "@/components/Stepper/Stepper";
import { useState, useEffect } from "react";
import { RegisterAction } from "./RegisterAction";

import { RegisterStep } from "@/components/Stepper/RegisterStep";
import { RegisterHeadStep } from "@/components/Header/RegisterHeadStep";
import { registartionSchema } from "@/lib/schema/register.schema";
import { defaults } from "@/components/constant/registration";
import { fields } from "@/components/constant/constant";
import { saveDraft, localDraft, deleteDraft } from "@/lib/local-storage";
import { uploadImage, savedValue } from "@/lib/cloud-storage";

export const RegisterForm = () => {
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registartionSchema),
    mode: "onChange",
    defaultValues: defaults,
  });

  const [step, setStep] = useState<FormStep | 3>(0);

  const submit = async (values: RegisterValues) => {
    const uploadImage1 = values.profileImage;

    const ImagePathname = await uploadImage(uploadImage1);

    const { email, firstName, lastName, phoneNumber, dateOfBirth, profileImage } = values;


   


      await savedValue({ email, firstName, lastName, phoneNumber, dateOfBirth, profileImage: ImagePathname });

      deleteDraft();
      form.reset(defaults);

      setStep(3);
    };
  


    const handleBack = () => {
      const previousStep = step === 2 ? 1 : 0;

      setStep(previousStep);
    };

    useEffect(() => {
      const savedValues = localDraft();
      if (savedValues) {
        form.reset({ ...defaults, ...savedValues.values });
        setStep(savedValues.step);
      }
    }, []);

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (step === 3) return;
      if (step === 2) {
      return form.handleSubmit(submit, (errors) => {
        console.table({
          password: errors.password?.message,
          confirmPassword: errors.confirmPassword?.message,
          phoneNumber: errors.phoneNumber?.message,
          profileImage: errors.profileImage?.message,
          dateOfBirth: errors.dateOfBirth?.message,
        });
      })(event);
    }
      const valid = await form.trigger(fields[step], { shouldFocus: true })
      if (!valid) return

      const nextStep = step === 0 ? 1 : 2;

      saveDraft(nextStep, form.getValues());

      setStep(nextStep);
    };

    return (
      <Card className="w-full   relative gap-0 rounded-[20px] border-[#ddc2ff5c] bg-transparent py-0 text-white">
        <CardContent className="p-4 sm:p-6">
          <form onSubmit={handleSubmit}>
            <Stepper step={step + 1} />
            <div className="mt-10">
              <RegisterHeadStep step={step} />
              <RegisterStep step={step} form={form} />

              <p id="email-hint" className="mt-2 text-xs text-[#c3b7d4]">
                A little connection starts with the right address.
              </p>
              <RegisterAction step={step} onBack={handleBack} loading={form.formState.isSubmitting} onStartover={()=>setStep(0)} />
            </div>
          </form>
        </CardContent>
      </Card>
    );
  };
