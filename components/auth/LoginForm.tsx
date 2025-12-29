"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/ui/Input";
import { loginSchema, LoginInput } from "@/lib/validations/login.schema";

export default function LoginForm() {
  const { register, handleSubmit, formState } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data: LoginInput) => {
    console.log("Login:", data);
    // later → call API
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
        disabled={!formState.isValid}
      >
        Sign In
      </button>
    </form>
  );
}
