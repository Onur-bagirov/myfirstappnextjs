"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signinFormSchema, type SigninFormValues } from "@/lib/validations/auth";

export function SigninForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isGitHubLoading, setIsGitHubLoading] = useState(false);

  const 
  {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } 
  = useForm<SigninFormValues>(
  {
    resolver: zodResolver(signinFormSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: SigninFormValues) => 
  {
    setFormError(null);
    const result = await signIn("credentials", 
    {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) 
    {
      setFormError("Invalid email or password");
      return;
    }

    router.push("/");
    router.refresh();
  };

  const handleGoogle = async () => 
  {
    setIsGoogleLoading(true);
    await signIn("google", { callbackUrl: "/" });
  };

  const handleGitHub = async () => 
  {
    setIsGitHubLoading(true);
    await signIn("github", { callbackUrl: "/" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-5">
      <div className="flex flex-col gap-1">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email}
          {...register("email")}/>
        {
        errors.email && 
        (
          <p className="text-xs text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="current-password" aria-invalid={!!errors.password} {...register("password")}/>
        {errors.password && 
        (
          <p className="text-xs text-destructive">{errors.password.message}</p>
        )}
      </div>

      {formError && <p className="text-xs text-destructive">{formError}</p>}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      <Button type="button"
        variant="outline"
        className="w-full"
        onClick={handleGoogle}
        disabled={isGoogleLoading}>
        {isGoogleLoading ? "Redirecting..." : "Continue with Google"}
      </Button>

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={handleGitHub}
        disabled={isGitHubLoading}>
        {isGitHubLoading ? "Redirecting..." : "Continue with GitHub"}
      </Button>
    </form>
  );
}