
import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("relative h-16 w-48", className)}>
    <Image 
        src="https://i.postimg.cc/d1j3bV3j/boby-plast-high-resolution-logo-transparent.png" 
        alt="BobbyPlast Logo"
        fill
        className="object-contain"
        priority
    />
  </div>
);

export default Logo;
