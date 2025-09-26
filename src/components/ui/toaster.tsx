"use client"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle2, AlertCircle, Info } from "lucide-react"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <div className="fixed top-0 z-[100] flex w-full flex-col-reverse p-4 sm:bottom-auto sm:right-0 sm:top-0 sm:flex-col md:max-w-[420px]">
      {toasts.map(function ({ id, title, description, variant, ...props }) {
        let Icon = Info;
        if (variant === 'success') Icon = CheckCircle2;
        if (variant === 'destructive') Icon = AlertCircle;

        return (
          <Alert key={id} variant={variant} {...props} className="mb-4">
            <Icon className="h-4 w-4" />
            <AlertTitle>{title}</AlertTitle>
            {description && (
              <AlertDescription>
                {description}
              </AlertDescription>
            )}
          </Alert>
        )
      })}
    </div>
  )
}
