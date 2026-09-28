"use client";

import { useEffect, useState } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { auth, firestore } from "@/lib/firebase/client";
import { onAuthStateChanged, type User, sendPasswordResetEmail } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/types";
import { User as UserIcon, Shield, Mail, KeyRound, Copy, Check, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminProfile;
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedUid, setCopiedUid] = useState(false);
  const [isSendingReset, setIsSendingReset] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        try {
          const adminDocRef = doc(firestore, "admins", currentUser.uid);
          const adminDocSnap = await getDoc(adminDocRef);

          if (adminDocSnap.exists()) {
            const adminData = adminDocSnap.data();
            if (adminData.is_developer) {
              setUserRole('Developer');
            } else if (adminData.is_admin) {
              setUserRole('Admin');
            } else {
              setUserRole(null);
            }
          } else {
            setUserRole(null);
          }
        } catch (error) {
          console.error("Error fetching user role from Firestore:", error);
          setUserRole(null);
        }
      } else {
        setUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handlePasswordReset = async () => {
    if (user && user.email) {
      setIsSendingReset(true);
      try {
        await sendPasswordResetEmail(auth, user.email);
        toast({
          title: t.toasts.resetEmailSentTitle,
          description: t.toasts.resetEmailSentDesc,
        });
      } catch (error: any) {
        toast({
          variant: "destructive",
          title: t.toasts.resetEmailErrorTitle,
          description: error.message,
        });
      } finally {
        setIsSendingReset(false);
      }
    }
  };

  const handleCopyUid = () => {
    if (user?.uid) {
      navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      setTimeout(() => setCopiedUid(false), 2000);
      toast({ title: "UID copied to clipboard" });
    }
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-3xl mx-auto">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-3xl mx-auto">
      {/* Header Banner */}
      <div className="flex items-center gap-3.5">
        <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-xs">
          <UserIcon className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{t.title}</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {language === 'BG' ? 'Управление на личния профил и сигурността на акаунта' : 'Manage your admin credentials and account security'}
          </p>
        </div>
      </div>

      {/* Main Profile Card */}
      <Card className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden">
        {/* User Hero Ribbon */}
        <div className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b border-border/60 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary text-primary-foreground font-black text-2xl flex items-center justify-center shadow-md">
            {user?.email ? user.email.charAt(0).toUpperCase() : "A"}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-foreground">{user?.email || "Administrator"}</h2>
              {userRole && (
                <Badge variant={userRole === 'Developer' ? 'default' : 'secondary'} className="text-xs">
                  <ShieldCheck className="h-3 w-3 mr-1" />
                  {translations[language].adminAdmins.roles[userRole]}
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              {language === 'BG' ? 'Упълномощен системен потребител с пълен достъп' : 'Authorized system administrator with administrative privileges'}
            </p>
          </div>
        </div>

        <CardContent className="p-6 space-y-5">
          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.emailLabel}
            </Label>
            <div className="relative">
              <Input id="email" value={user?.email || "N/A"} readOnly className="rounded-xl bg-muted/40 font-medium pl-10" />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Role */}
          <div className="space-y-2">
            <Label htmlFor="role" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.roleLabel}
            </Label>
            <div className="relative">
              <Input
                id="role"
                value={userRole ? translations[language].adminAdmins.roles[userRole] : translations[language].adminAdmins.roles.None}
                readOnly
                className="rounded-xl bg-muted/40 font-medium pl-10"
              />
              <Shield className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* UID */}
          <div className="space-y-2">
            <Label htmlFor="uid" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {t.uidLabel}
            </Label>
            <div className="flex gap-2">
              <Input id="uid" value={user?.uid || "N/A"} readOnly className="rounded-xl bg-muted/40 font-mono text-xs" />
              <Button
                type="button"
                variant="outline"
                onClick={handleCopyUid}
                className="rounded-xl shrink-0 gap-1.5"
              >
                {copiedUid ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                <span className="text-xs">{copiedUid ? "Copied" : "Copy"}</span>
              </Button>
            </div>
          </div>
        </CardContent>

        {/* Security & Password Reset Action */}
        <CardFooter className="bg-muted/20 p-6 border-t border-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 font-semibold text-sm text-foreground">
              <KeyRound className="h-4 w-4 text-primary" />
              <span>{language === 'BG' ? 'Промяна на паролата' : 'Password & Authentication'}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              {language === 'BG'
                ? 'Ще получите имейл с връзка за безопасно задаване на нова парола.'
                : 'A secure password reset link will be dispatched to your registered email address.'}
            </p>
          </div>

          <Button
            onClick={handlePasswordReset}
            disabled={!user?.email || isSendingReset}
            className="rounded-xl shadow-xs shrink-0 w-full sm:w-auto"
          >
            {isSendingReset ? (language === 'BG' ? 'Изпращане...' : 'Sending...') : t.resetPasswordButton}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
