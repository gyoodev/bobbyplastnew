import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 180 28"
    className={cn("text-primary h-7", className)}
    {...props}
    aria-label="BobbyPlast Logo"
  >
    <text
      x="0"
      y="20"
      fontFamily="inherit"
      fontSize="24"
      fontWeight="800"
      className="fill-current tracking-widest"
    >
      BobbyPlast
    </text>
  </svg>
);

export default Logo;
