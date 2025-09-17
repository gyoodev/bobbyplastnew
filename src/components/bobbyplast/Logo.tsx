import Image from "next/image";
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2", className)}>
    <Image 
      src="https://i.postimg.cc/4NwK6X1c/Messenger-creation-A2-C267-E2-D312-4294-A6-D5-5883-F9-D825-A2.jpg" 
      alt="BobbyPlast Logo"
      width={128}
      height={35}
      className="h-auto w-auto"
      priority
    />
  </div>
);

export default Logo;
