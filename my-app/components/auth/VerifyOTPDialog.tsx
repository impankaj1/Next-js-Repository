"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


const otpSchema = z.object({
  otp: z.string().min(6, "Please enter the complete OTP code"),
});

export type OTPFormValues = z.infer<typeof otpSchema>;

interface VerifyOTPDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  handleSubmit: (values: OTPFormValues) => void;
  isPending: boolean;
}

const VerifyOTPDialog = ({
  open,
  onOpenChange,
  email,
  handleSubmit,
  isPending,
}: VerifyOTPDialogProps) => {
  const form = useForm<OTPFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = (values: OTPFormValues) => {
    handleSubmit(values);
  };

  const handleResendOTP = () => {
   
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-brand-secondary mb-4 text-center">
            Check your Email
          </DialogTitle>
          <DialogDescription className="text-brand-body-text text-center">
            <div className="flex flex-col">
              We've sent a 6-digit code to{" "}
              <span className="font-medium text-[#150b3d]">{email}</span>
            </div>
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* OTP Input Field */}
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="flex justify-center">
                      <InputOTP maxLength={6} disabled={isPending} {...field}>
                        <InputOTPGroup>
                          <InputOTPSlot
                            index={0}
                            className="h-12 w-12 rounded-lg mr-2"
                          />
                          <InputOTPSlot
                            index={1}
                            className="h-12 w-12 rounded-lg mr-2"
                          />
                          <InputOTPSlot
                            index={2}
                            className="h-12 w-12 rounded-lg mr-2"
                          />
                          <InputOTPSlot
                            index={3}
                            className="h-12 w-12 rounded-lg mr-2"
                          />
                          <InputOTPSlot
                            index={4}
                            className="h-12 w-12 rounded-lg mr-2"
                          />
                          <InputOTPSlot
                            index={5}
                            className="h-12 w-12 rounded-lg mr-2"
                          />
                        </InputOTPGroup>
                      </InputOTP>
                    </div>
                  </FormControl>
                  <FormMessage className="text-sm text-red-500 text-center" />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isPending}
              className="w-full  text-white font-semibold py-2 rounded-lg transition-colors"
            >
              {isPending ? (
                <>
                  <Loader2 size={18} className="mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                "Verify OTP"
              )}
            </Button>

            {/* Resend OTP */}
            <div className="text-center">
              <p className="text-sm text-brand-body-text">
                Didn't receive the code?{" "}
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={isPending}
                  className="text-brand-primary hover:text-[#FCA34D] font-medium"
                >
                  Resend OTP
                </button>
              </p>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default VerifyOTPDialog;
