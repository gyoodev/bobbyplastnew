"use client";

import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ExternalLink, ChevronRight, User as UserIcon, Settings, LogOut, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";
import { useAdmin } from "@/context/admin-context";
import ThemeSwitcher from "@/components/bobbyplast/ThemeSwitcher";
import LanguageSwitcher from "@/components/bobbyplast/LanguageSwitcher";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { auth } from "@/lib/firebase/client";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

type AdminHeaderProps = {
  title: string;
};

export default function AdminHeader({ title }: AdminHeaderProps) {
  const { language } = useLanguage();
  const { user, userRole } = useAdmin();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/admin/login");
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const getInitials = (email?: string | null) => {
    if (!email) return "AD";
    const parts = email.split("@")[0].split(/[._-]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return email.slice(0, 2).toUpperCase();
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border/70 bg-background/80 px-4 sm:px-6 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 transition-colors shadow-xs">
      {/* Left: Sidebar trigger + Breadcrumb title */}
      <div className="flex items-center gap-3 min-w-0">
        <SidebarTrigger className="h-9 w-9 rounded-lg border border-border/60 hover:bg-accent/15 transition-all text-muted-foreground hover:text-foreground" />
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="hidden sm:inline font-medium">
            {language === "BG" ? "Администрация" : "Admin"}
          </span>
          <ChevronRight className="hidden sm:inline h-4 w-4 text-muted-foreground/50" />
          <h1 className="text-base sm:text-lg font-bold text-foreground truncate">
            {title}
          </h1>
        </div>

        {/* Live sync badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Live Cloud</span>
        </div>
      </div>

      {/* Right controls: Theme, Language, Live Site & User Avatar */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Language Switcher */}
        <div className="flex items-center rounded-lg border border-border/60 p-0.5 bg-muted/40">
          <LanguageSwitcher className="h-7 text-xs font-semibold px-2" />
        </div>

        {/* Theme Switcher */}
        <div className="hidden sm:flex">
          <ThemeSwitcher />
        </div>

        {/* Live site link */}
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-8 px-2.5 sm:px-3 text-xs font-medium rounded-lg border-border/70 hover:bg-primary/10 hover:text-primary hover:border-primary/40 transition-all group"
        >
          <Link href="/" target="_blank">
            <span className="hidden md:inline">
              {language === "BG" ? "Преглед на сайта" : "View Site"}
            </span>
            <span className="md:hidden">
              {language === "BG" ? "Сайт" : "Site"}
            </span>
            <ExternalLink className="ml-1.5 h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </Button>

        {/* User profile dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-primary/30 transition-all focus:outline-none">
              <Avatar className="h-8 w-8 border border-border shadow-xs">
                <AvatarFallback className="bg-gradient-to-tr from-primary/80 to-sky-400 text-primary-foreground font-semibold text-xs">
                  {getInitials(user?.email)}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-1.5 rounded-xl border-border/70 backdrop-blur-xl bg-popover/95 shadow-lg">
            <DropdownMenuLabel className="font-normal px-2.5 py-2">
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-foreground truncate max-w-[130px]">
                    {user?.email ? user.email.split("@")[0] : "Admin"}
                  </p>
                  {userRole && (
                    <Badge
                      variant="outline"
                      className={`text-[10px] px-1.5 py-0 h-4 uppercase font-bold ${
                        userRole === "Developer"
                          ? "border-violet-500/40 text-violet-600 dark:text-violet-400 bg-violet-500/10"
                          : "border-primary/40 text-primary bg-primary/10"
                      }`}
                    >
                      {userRole}
                    </Badge>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  {user?.email || "admin@bobbyplast.com"}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="my-1" />
            <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
              <Link href="/admin/profile" className="flex items-center gap-2 text-xs py-1.5">
                <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
                <span>{language === "BG" ? "Моят профил" : "My Profile"}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
              <Link href="/admin/settings" className="flex items-center gap-2 text-xs py-1.5">
                <Settings className="h-3.5 w-3.5 text-muted-foreground" />
                <span>{language === "BG" ? "Настройки на сайта" : "Site Settings"}</span>
              </Link>
            </DropdownMenuItem>
            {userRole === "Developer" && (
              <DropdownMenuItem asChild className="rounded-lg cursor-pointer">
                <Link href="/admin/admins" className="flex items-center gap-2 text-xs py-1.5">
                  <Shield className="h-3.5 w-3.5 text-violet-500" />
                  <span>{language === "BG" ? "Управление на екип" : "Manage Admins"}</span>
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator className="my-1" />
            <DropdownMenuItem
              onClick={handleLogout}
              className="rounded-lg cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10 text-xs py-1.5"
            >
              <LogOut className="h-3.5 w-3.5 mr-2" />
              <span>{language === "BG" ? "Изход от профила" : "Sign Out"}</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}