import React from 'react'
import { CircleCheck } from 'lucide-react'
export const StepSuccess = () => {
  return (
    <div className='flex flex-col justify-center items-center mt-20 mb-10'>
      
      <CircleCheck className='size-12'/>
      
      <p className="text-3xl font-semibold tracking-tight">You’re all set!</p>
      <p className="mt-3 text-sm text-[#c3b7d4]">Your profile has been created.</p>
    </div>
  )
}
