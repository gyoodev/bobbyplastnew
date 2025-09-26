
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/bobbyplast/Logo";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Globe } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { auth, firestore } from "@/lib/firebase/client";
import { signInWithEmailAndPassword, onAuthStateChanged, getIdTokenResult } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const LoginContent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language].adminLogin;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/admin/dashboard");
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update last login timestamp
      const adminDocRef = doc(firestore, "admins", user.uid);
      await setDoc(adminDocRef, { lastLogin: serverTimestamp() }, { merge: true });

      // Force refresh of the token to get custom claims right away
      await getIdTokenResult(userCredential.user, true);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    }
  };
  
  const toggleLanguage = () => {
      setLanguage(language === 'EN' ? 'BG' : 'EN');
  }

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary">
        <Card className="w-full max-w-sm relative">
            <div className="absolute top-4 right-4">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="ghost" size="icon" onClick={toggleLanguage}>
                                <Globe className="h-5 w-5" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{t.languageTooltip} ({language})</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
            <CardHeader className="text-center pt-12">
            <div className="flex justify-center mb-4">
                <Logo />
                </div>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
            </CardHeader>
            <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="email">{t.emailLabel}</Label>
                <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    required
                />
                </div>
                <div className="space-y-2">
                <Label htmlFor="password">{t.passwordLabel}</Label>
                <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                </div>
                {error && <p className="text-sm text-destructive">{error}</p>}
                <Button type="submit" className="w-full">
                {t.loginButton}
                </Button>
            </form>
            </CardContent>
        </Card>
    </div>
  );
}

export default function LoginPage() {
    return (
        <LoginContent />
    )
}
