// src/app/auth/login/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { AppLogo } from "@/components/icons";
import { useAuth } from "@/hooks/use-auth";
import { useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      router.push("/dashboard");
    } catch (error) {
      console.error("Error signing in with Google: ", error);
    }
  };

  if (loading || user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="flex flex-col items-center space-y-4">
        <AppLogo className="w-16 h-16 text-primary" />
        <h1 className="text-3xl font-bold">Kerala Krishi Mitra</h1>
        <p className="text-muted-foreground">Your AI-powered personal farming assistant.</p>
        <Button onClick={handleGoogleSignIn} size="lg">
          Sign in with Google
        </Button>
      </div>
    </div>
  );
}
