import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <div className="flex items-center gap-2">
    <svg 
      width="24" 
      height="40" 
      viewBox="0 0 24 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-auto", className)}
    >
      <path d="M0 0H24V40H0V0Z" fill="#0278C6"/>
      <path d="M5 6H19V34H5V6Z" fill="white"/>
      <path d="M5 22H19V23H5V22Z" fill="#0278C6"/>
    </svg>
    <div className={cn("text-lg font-extrabold tracking-wider leading-tight text-foreground", className)}>
        BOBBY<br/>PLAST
    </div>
  </div>
);

export default Logo;
