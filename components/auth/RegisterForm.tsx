"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/ui/Input";
import { registerSchema, RegisterInput } from "@/lib/validations/register.schema";

export default function RegisterForm() {
  const { register, handleSubmit, formState } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = (data: RegisterInput) => {
    console.log("Register:", data);
    // later → API call
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        label="Full Name"
        {...register("name")}
        error={formState.errors.name?.message}
        className="w-full"
      />
      <Input
        label="Email"
        {...register("email")}
        error={formState.errors.email?.message}
        className="w-full"
      />

      <Input
        label="Password"
        type="password"
        {...register("password")}
        error={formState.errors.password?.message}
        className="w-full"
      />

      <Input
        label="Confirm Password"
        type="password"
        {...register("confirmPassword")}
        error={formState.errors.confirmPassword?.message}
        className="w-full"
      />

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        disabled={!formState.isValid}
      >
        Create Account
      </button>
    </form>
  );
}
