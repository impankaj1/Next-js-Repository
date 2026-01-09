"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginForm() {
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const isLoginPending = false;
  //   const { mutate: loginMutation, isPending: isLoginPending } =
  //     useLoginMutation();

  const [showPassword, setShowPassword] = useState(false);
  //   const { mutate: googleAuthentication, isPending: isGooglePending } =
  //     useGoogleAuth();
  const router = useRouter();

  //   const handleGoogleLogin = useGoogleLogin({});

  function onSubmit(values: z.infer<typeof loginSchema>) {
    const loginData = {
      email: values.email,
      password: values.password,
    };
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-col max-w-xl  xl:mt-0  items-center justify-center mx-auto px-8 xl:h-screen">
      <div className="bg-white xl:min-w-[50%] p-10 shadow-xl rounded-xl">
        <div className=" rounded-lg shadow-lg  ">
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

          {/* Welcome heading */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-semibold text-gray-900">
              Welcome back!
            </h1>
          </div>

          {/* Login form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        {...field}
                        type="email"
                        className="w-full px-4 py-5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8DC73F] focus:border-transparent"
                        placeholder="olivia@untitledui.com"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          type={showPassword ? "text" : "password"}
                          className="w-full py-5 border border-gray-300 rounded-lg focus:outline-none focus:border-transparent pr-12"
                          placeholder="Password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          className="absolute right-3 top-1/2 transform -translate-y-1/2"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-5 w-5 text-gray-500" />
                          ) : (
                            <Eye className="h-5 w-5 text-gray-500" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Privacy policy text */}
              <div className="text-[10px] text-center text-gray-500 py-2">
                By creating an account, you agreeing to our{" "}
                <Link href="/privacy-policy" className="underline">
                  Privacy Policy
                </Link>
                , and{" "}
                <Link href="/electronics-policy" className="underline">
                  Electronics Communication Policy
                </Link>
              </div>

              <div className="flex text-gray-500 justify-between">
                <div className="flex gap-2">
                  <Checkbox />
                  <p className="text-sm font-medium">Remember Me</p>
                </div>
                <Link href="/forgot-password" className="text-sm  font-medium">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                disabled={isLoginPending}
                className="w-full text-white py-5 rounded-lg font-medium"
              >
                {isLoginPending ? "Signing In..." : "Sign In"}
              </Button>
            </form>
          </Form>

          {/* Social login options */}
          <div className="mt-8">
            <div className="flex items-center justify-center space-x-6">
              <Button
                onClick={() => {}}
                variant="outline"
                className="p-5 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Image
                  src="/auth/google.svg"
                  alt="Google logo"
                  width={20}
                  height={20}
                  priority
                />
              </Button>

              <Button
                variant="outline"
                className="p-5 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Image
                  src="/auth/apple.svg"
                  alt="Apple logo"
                  width={20}
                  height={20}
                  priority
                />
              </Button>

              <Button
                variant="outline"
                className="p-5 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Image
                  src="/auth/facebook.svg"
                  alt="Facebook logo"
                  width={8}
                  height={8}
                  priority
                  className="w-5 h-5"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
