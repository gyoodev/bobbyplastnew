import { cn } from "@/lib/utils";

export const Nextjs = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn(className)}
    >
      <path fill="#fff" d="M128 128H0V0h128z" />
      <path
        d="M71.7 101.3V50.6L44.2 78.1h-4.3V26.7h7.9v50.7l27.5-27.5h4.3v74.4h-7.9z"
        opacity={0.8}
      />
    </svg>
  );
};
