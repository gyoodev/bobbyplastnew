
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/bobbyplast/Logo";
import { supabase } from "@/lib/supabase/client";
import { LanguageProvider, useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Globe } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TooltipProvider } from "@radix-ui/react-tooltip";

const LoginContent = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { language, setLanguage } = useLanguage();
  const t = translations[language].adminLogin;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { data: { user }, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
    } else if (user) {
        // Now check if the user is in our custom admins table
        const { data: adminUser, error: adminError } = await supabase
            .from('admins')
            .select('user_id')
            .eq('user_id', user.id)
            .single();
        
        if(adminError || !adminUser) {
            await supabase.auth.signOut();
            setError("You are not authorized to access this panel.");
        } else {
            router.push("/admin/dashboard");
        }
    }
  };
  
  const toggleLanguage = () => {
      setLanguage(language === 'EN' ? 'BG' : 'EN');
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
    <LanguageProvider>
      <LoginContent />
    </LanguageProvider>
  );
}
