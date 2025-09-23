
import { cn } from "@/lib/utils";
import Image from "next/image";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("", className)}>
    <Image 
        src="https://i.postimg.cc/BvtLMRvv/file-00000000a41c622fb2e51c3a072d7e47.png" 
        alt="BobbyPlast Logo"
        width={128}
        height={35}
        className="h-auto w-auto"
        priority
    />
  </div>
);

export default Logo;

    