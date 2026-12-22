"use client"

import { Input } from '@/components/ui/input'

import { useState } from 'react'
import { checkpin } from '@/lib/check-in'
import { Button } from '@/components/ui/button'
import { useRouter } from "next/navigation";

type TicketCheckinProps = {
  bookingId: string;
};

export const TicketCheckin = ({
  bookingId,
}: TicketCheckinProps) => {
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const [savePin, setSavePin] = useState("")
  const [success, setSuccess] = useState(false);


const handleSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setIsLoading(true);
  setError("");

  try {
    const result = await checkpin(
      savePin,
      bookingId
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    setSuccess(true);
    setSavePin("");

    router.refresh();

  } catch {
    setError("Something went wrong.");
  } finally {
    setIsLoading(false);
  }
};
    if (success) {
  return (
    <div className="space-y-4 text-center">
      <p className="text-green-500">
        Check-in successful
      </p>

      <Button
        onClick={() => router.replace("/scan")}
      >
        Scan next ticket
      </Button>
    </div>
  );
}
  

  return (
      <div>
          

        <div className="flex  justify-center">
          <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-5 space-y-4">
          <div className="flex items-center justify-between  mt-4 ">
              <p className="text-sm font-semibold">Staff admission</p>
              <p className="text-xs text-muted-foreground">Awaitin check in</p>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">Staff Pin</p>
          <Input
            type="password"
            value={savePin}
            onChange={(e)=>setSavePin(e.target.value)}
           
            className=" mt-4 h-10 w-full rounded-lg bg-transparent border border-input  text-sm">
          
          </Input>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <Button
            type="submit"  disabled={isLoading}
          
            className="h-10 bg-white mt-6 rounded-lg text-black text-sm" >
     
                {isLoading ? "Loading..." : "Continue"}
          </Button>

          <p className="mt-3 text-xs text-muted-foreground">Checking in admits everyone on this ticket.</p>

      
      </form> 
      
      
      
      </div>
    </div>
  )
}
