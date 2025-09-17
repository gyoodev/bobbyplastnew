import { cn } from "@/lib/utils";

const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 130 28"
    className={cn("text-primary h-7", className)}
    {...props}
    aria-label="BobbyPlast Logo"
  >
    <path
      d="M13.92,4.48a6,6,0,0,1,8.48,0l3.12,3.12a2,2,0,0,1,0,2.82l-3.12,3.12a6,6,0,0,1-8.48,0L5.44,8.42a2,2,0,0,1,0-2.82Z"
      className="fill-accent"
    />
    <text
      x="32"
      y="20"
      fontFamily="inherit"
      fontSize="20"
      fontWeight="800"
      className="fill-current"
    >
      BobbyPlast
    </text>
  </svg>
);

export default Logo;
