import { Camera, Lock, User } from "lucide-react";
import { FieldPath } from "react-hook-form";


export const STEPS = [
  { label: "Personal info", icon: User },
  { label: "Security", icon: Lock },
  { label: "Profile", icon: Camera },
] as const;

export const copy = {
  0: {
    step: "Step 1 of 3",
    title: "Let’s start with you.",
    description: "A few details to make this space your own.",
  },
  1: {
    step: "Step 2 of 3",
    title: "Keep it just yours.",
    description: "A strong password for everything that’s ahead.",
  },
  2: {
    step: "Step 3 of 3",
    title: "Make yourself at home.",
    description: "The finishing touches. A little personality goes a long way.",
  },
}

export const fields: Record<FormStep, FieldPath<RegisterValues>[]> = {
  0: ["firstName", "lastName", "email"],
  1: ["password", "confirmPassword"],
  2: ["phoneNumber", "dateOfBirth", "profileImage"],
};