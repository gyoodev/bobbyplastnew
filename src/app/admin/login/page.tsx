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
import { Globe, Lock, Mail, ShieldCheck, Loader2, AlertCircle } from "lucide-react";
import { auth, firestore } from "@/lib/firebase/client";
import { signInWithEmailAndPassword, onAuthStateChanged, getIdTokenResult } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

const LoginContent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
    setSubmitting(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Update last login timestamp
      const adminDocRef = doc(firestore, "admins", user.uid);
      await setDoc(adminDocRef, { lastLogin: serverTimestamp() }, { merge: true });

      // Force refresh of token
      await getIdTokenResult(userCredential.user, true);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(
        language === 'BG'
          ? "Невалиден имейл или парола. Моля проверете данните си."
          : (err.message || "Invalid credentials. Please verify your email and password.")
      );
    } finally {
      setSubmitting(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'BG' : 'EN');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-xs text-muted-foreground font-medium tracking-wide">
          {language === 'BG' ? "Зареждане на конзолата..." : "Initializing console..."}
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 bg-background overflow-hidden selection:bg-primary/20">
      {/* Ambient background decoration */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full bg-primary/10 blur-[130px] -top-24 -left-24 absolute" />
        <div className="w-[450px] h-[450px] rounded-full bg-blue-500/10 blur-[120px] -bottom-24 -right-24 absolute" />
      </div>

      {/* Floating Language Switcher */}
      <div className="absolute top-6 right-6 z-20">
        <Button
          variant="outline"
          size="sm"
          onClick={toggleLanguage}
          className="rounded-full bg-card/60 backdrop-blur-md border-border/80 shadow-xs gap-1.5 text-xs font-semibold hover:bg-card"
        >
          <Globe className="h-3.5 w-3.5 text-primary" />
          <span>{language === 'EN' ? 'BG' : 'EN'}</span>
        </Button>
      </div>

      {/* Login Card */}
      <Card className="w-full max-w-[420px] rounded-3xl border border-border/80 bg-card/85 backdrop-blur-xl shadow-2xl relative z-10 overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-primary/80 to-blue-600" />

        <CardHeader className="text-center pt-8 pb-4 space-y-3">
          <div className="flex justify-center mb-1">
            <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 shadow-xs">
              <Logo />
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl font-black tracking-tight text-foreground">
              {t.title}
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-1">
              {t.description}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="p-6 pt-2 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.emailLabel}
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@bobbyplast.com"
                  required
                  className="rounded-xl pl-10 bg-background/80 focus-visible:ring-1"
                />
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t.passwordLabel}
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="rounded-xl pl-10 bg-background/80 focus-visible:ring-1"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs leading-relaxed animate-in fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <Button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl h-11 font-bold shadow-md hover:shadow-lg transition-all gap-2 mt-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{language === 'BG' ? "Влизане..." : "Signing in..."}</span>
                </>
              ) : (
                <span>{t.loginButton}</span>
              )}
            </Button>
          </form>

          {/* Security footnote */}
          <div className="flex items-center justify-center gap-1.5 pt-4 border-t border-border/50 text-[11px] text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>256-bit SSL Encrypted • BobbyPlast Admin Console</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default function LoginPage() {
  return <LoginContent />;
}
