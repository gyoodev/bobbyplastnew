
import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("relative h-24 w-64", className)}>
    <Image 
        src="https://i.postimg.cc/yNPBrnmQ/file-00000000a41c622fb2e51c3a072d7e47.png" 
        alt="BobbyPlast Logo"
        fill
        className="object-contain"
        priority
    />
  </div>
);

export default Logo;
