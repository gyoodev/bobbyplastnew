import { cn } from "@/lib/utils";

export const Python = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn(className)}
    >
      <g fill="#3776AB">
        <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64h32v-32H64c-17.7 0-32-14.3-32-32S46.3 32 64 32V0zm0 45c-10.5 0-19 8.5-19 19s8.5 19 19 19h45v-38H64z" />
      </g>
      <g fill="#FFD43B">
        <path d="M64 128c35.3 0 64-28.7 64-64S99.3 0 64 0v32c17.7 0 32 14.3 32 32s-14.3 32-32 32h32v32H64zm0-45c10.5 0 19-8.5 19-19s-8.5-19-19-19v38z" />
      </g>
    </svg>
  );
};
