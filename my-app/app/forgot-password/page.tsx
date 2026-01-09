"use client";

import VerifyOTPDialog, {
  OTPFormValues,
} from "@/components/auth/VerifyOTPDialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
type ForgotPasswordStep = "email" | "success";

const ForgotPassword = () => {
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [showOTPDialog, setShowOTPDialog] = useState(false);
  const router = useRouter();
  const isSendResetPasswordOtpPending = false;
  const isVerifyPending = false;

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (values: ForgotPasswordFormValues) => {
    //     sendResetPasswordOtp(values, {
    //       onSuccess: (response: any) => {
    //         console.log("Reset password otp sent to:", values.email);
    //         setSubmittedEmail(values.email);
    setShowOTPDialog(true);
    //       },
    //       onError: (error) => {
    //         console.log("Error sending reset password otp:", error);
    //       },
    //     });
  };

  const handleVerifyResetPasswordOtp = (data: OTPFormValues) => {
    //     verifyOtp(
    //       { email: submittedEmail, otp: data.otp },
    //       {
    //         onSuccess: (response: any) => {
    //           toast.success("Otp verified successfully");
    setShowOTPDialog(false);
    router.push("/reset-password");
    //         },
    //         onError: (error) => {
    //           toast.error(error.message || "OTP verification failed");
    //         },
    //       }
    //     );
  };

  return (
    <>
      <VerifyOTPDialog
        open={showOTPDialog}
        onOpenChange={setShowOTPDialog}
        email={submittedEmail}
        handleSubmit={handleVerifyResetPasswordOtp}
        isPending={isVerifyPending}
      />
      <div className="min-h-screen bg-linear-to-r from-slate-50 to to-slate-100 flex  items-center justify-center px-4">
        <div className=" min-w-xl shadow-xl bg-white rounded-2xl p-8 space-y-6">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image
              src="/logo/logoIcon.png"
              alt="logo"
              width={60}
              height={60}
              className="rounded-lg"
              priority
            />
          </div>
          {/* Form Container */}
          <div className="">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-brand-secondary mb-2">
                Forget Password
              </h1>
              <p className="text-brand-body-text">
                We'll help you reset your password
              </p>
            </div>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* Email Field */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-brand-body-text">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="you@example.com"
                          type="email"
                          disabled={isSendResetPasswordOtpPending}
                          className="border-slate-300 h-12"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-sm text-red-500" />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSendResetPasswordOtpPending}
                  className="w-full font-semibold py-2 rounded-lg transition-colors"
                >
                  {isSendResetPasswordOtpPending ? (
                    <>
                      <Loader2 size={18} className="mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send OTP"
                  )}
                </Button>

                {/* Back to Login */}
                <Link
                  href="/login"
                  className="flex items-center justify-center gap-2 text-sm text-brand-body-texthover:text-brand-secondary font-medium "
                >
                  <ArrowLeft size={16} />
                  Back to Login
                </Link>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;
