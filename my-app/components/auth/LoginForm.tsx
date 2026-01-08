'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
// import { useLoginMutation } from '@/lib/tanstack-query/services/auth/useAuthServices';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

const loginSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const isPending = false;

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const router = useRouter();

  // ✅ Correct destructuring — use isPending (not pending)
  //   const { mutate: login, isPending } = useLoginMutation();

  // ✅ Handle form submit
  function onSubmit(values: z.infer<typeof loginSchema>) {
    router.push('/dashboard');
    //     login(values, {
    //       onSuccess: (response) => {
    //         const token = response.data.token;
    //         localStorage.setItem('token', token);
    //         toast.success('Login successful!');
    //         router.push('/dashboard');
    //       },
    //       onError: (error) => {
    //         console.error('❌ Login Failed:', error);
    //         toast.error('Invalid email or password');
    //       },
    //     });
  }

  const handleSwichPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className='flex flex-col h-screen  xl:mt-0 items-center justify-center mx-auto px-8 bg-white'>
      {/* Logo */}
      <div className='flex justify-center mb-8'>
        <Image
          src='/logo.svg'
          alt='logo'
          width={100}
          height={100}
          className='rounded-lg'
          priority
        />
      </div>

      {/* Welcome heading */}
      <div className='mb-8 text-center'>
        <h1 className='text-3xl font-semibold text-gray-900'>Welcome back!</h1>
      </div>

      {/* Login form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
          {/* Email */}
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    {...field}
                    type='email'
                    placeholder='olivia@untitledui.com'
                    className='w-full px-4 py-5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8DC73F]'
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
          <FormField
            control={form.control}
            name='password'
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className='relative'>
                    <Input
                      {...field}
                      type={showPassword ? 'text' : 'password'}
                      placeholder='Password'
                      className='w-full py-5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8DC73F]'
                    />
                    <div className='absolute right-3 top-3'>
                      {showPassword ? (
                        <Eye
                          className='h-4 w-4 text-black'
                          onClick={handleSwichPassword}
                        />
                      ) : (
                        <EyeOff
                          className='h-4 w-4 text-black'
                          onClick={handleSwichPassword}
                        />
                      )}
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className='mt-8 flex justify-center'>
            <Link
              href='/forgot-password'
              className='text-[#8DC73F] hover:text-[#7AB82F] text-sm'
            >
              Forget Password?
            </Link>
          </div>

          {/* Privacy policy */}
          <div className='text-sm text-gray-500 py-2'>
            By creating an account, you agree to our{' '}
            <Link href='/privacy-policy' className='underline'>
              Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href='/electronics-policy' className='underline'>
              Electronics Communication Policy
            </Link>
            .
          </div>

          <Button
            type='submit'
            disabled={isPending}
            className='w-full bg-[#8DC73F] hover:bg-[#7AB82F] text-white py-5 rounded-lg font-medium'
          >
            {isPending ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
      </Form>

      {/* Social login */}
      <div className='mt-8'>
        <div className='flex items-center justify-center space-x-6'>
          {['google', 'apple', 'facebook'].map((provider) => (
            <Button
              key={provider}
              variant='outline'
              className='p-5 border border-gray-300 rounded-lg hover:bg-gray-50'
            >
              <Image
                src={`/auth/${provider}.svg`}
                alt={`${provider} logo`}
                width={20}
                height={20}
                priority
              />
            </Button>
          ))}
        </div>
      </div>

      {/* Sign up link */}
    </div>
  );
}
