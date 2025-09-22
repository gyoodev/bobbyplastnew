
"use client";

import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/use-mounted";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Laptop } from "lucide-react";
import { cn } from "@/lib/utils";

const ThemeSwitcher = () => {
    const { theme, setTheme } = useTheme();
    const mounted = useMounted();
  
    if (!mounted) {
      return <div className="h-9 w-10 rounded-md bg-muted animate-pulse" />;
    }
  
    return (
        <div className="inline-flex h-9 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme("light")}
                className={cn("rounded-md w-auto px-2 h-7 text-sm", theme === "light" && "bg-background text-foreground shadow-sm")}
            >
                <Sun className="h-4 w-4" />
                <span className="sr-only">Light Mode</span>
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme("dark")}
                className={cn("rounded-md w-auto px-2 h-7 text-sm", theme === "dark" && "bg-background text-foreground shadow-sm")}
            >
                <Moon className="h-4 w-4" />
                <span className="sr-only">Dark Mode</span>
            </Button>
            <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme("system")}
                className={cn("rounded-md w-auto px-2 h-7 text-sm", theme === "system" && "bg-background text-foreground shadow-sm")}
            >
                <Laptop className="h-4 w-4" />
                <span className="sr-only">System Mode</span>
            </Button>
        </div>
    )
}

export default ThemeSwitcher;
