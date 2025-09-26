"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react"

export function Toaster() {
  const { toasts, dismiss } = useToast()

  return (
    <div className="fixed top-0 z-[100] flex w-full flex-col-reverse p-4 sm:bottom-auto sm:right-0 sm:top-0 sm:flex-col md:max-w-[420px]">
      {toasts.map(function ({ id, title, description, variant, ...props }) {
        let Icon = Info;
        if (variant === 'success') Icon = CheckCircle2;
        if (variant === 'destructive') Icon = AlertCircle;
        if (variant === 'default') Icon = Info;


        return (
          <Alert key={id} variant={variant} className="mb-4 shadow-lg">
            <Icon className="h-5 w-5" />
            <div className="ml-2">
                {title && <AlertTitle>{title}</AlertTitle>}
                {description && (
                <AlertDescription>
                    {description}
                </AlertDescription>
                )}
            </div>
             <button
                onClick={() => dismiss(id)}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1 text-foreground/50 opacity-100 ring-offset-background transition-opacity hover:text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </button>
          </Alert>
        )
      })}
    </div>
  )
}
