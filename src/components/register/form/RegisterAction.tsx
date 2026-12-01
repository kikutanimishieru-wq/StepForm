import { Button } from "@/components/ui/button";
type RegisterActionProps = {
  step: FormStep | 3
  onBack: () => void;
  loading: boolean
  onStartover: ()=> void
}

export const RegisterAction = ({step, onBack, loading, onStartover}: RegisterActionProps ) => {
  let label = step === 2 ? "Create my profile" : "Continue"
  
  const LoadingSection = loading ? "...Loading" : label;
  
  if (step === 3) {
    return (
      <Button
        type="button"
        onClick={onStartover}
        className="mt-4 h-11 w-full bg-purple-400 text-slate-950 hover:bg-purple-300"
      
      >
        Start over
      </Button>
    )
  }
  return (
     <div className="flex gap-3">
      {step > 0 && (
        <Button
                  type="button"
                  onClick={onBack}
                  
          
          className="flex flex-1 mt-4 h-11 w-full bg-purple-400 text-slate-950 hover:bg-purple-300"
        >
          Back
        </Button>
      )}

      <Button
        type="submit"

        className="flex  flex-3  mt-4 h-11 w-full bg-purple-400 text-slate-950 hover:bg-purple-300"
      >
        {LoadingSection}
      </Button>

    </div>
  );
};
