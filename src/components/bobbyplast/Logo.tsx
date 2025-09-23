
import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("relative h-9 w-32", className)}>
    <Image 
        src="https://i.postimg.cc/Sx2G238L/bobbyplast-logo.png" 
        alt="BobbyPlast Logo"
        fill
        className="object-contain"
        priority
    />
  </div>
);

export default Logo;
