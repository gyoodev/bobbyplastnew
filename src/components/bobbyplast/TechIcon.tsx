import { Layers, Layers3, MoveHorizontal, Leaf, ShieldCheck, DoorOpen, Wind, Frame } from "lucide-react";
import { cn } from "@/lib/utils";

export const TechIcon = ({ tech, className }: { tech: string, className?: string }) => {
    const iconClassName = cn("h-6 w-6", className);

    switch (tech.toLowerCase()) {
        case 'pvc': return <Frame className={iconClassName} />;
        case 'aluminum': return <Frame className={cn(iconClassName, "text-blue-500")} />;
        case 'double glazing': return <Layers className={iconClassName} />;
        case 'triple glazing': return <Layers3 className={iconClassName} />;
        case 'sliding systems': return <MoveHorizontal className={iconClassName} />;
        case 'energy efficient': return <Leaf className={cn(iconClassName, "text-green-500")} />;
        case 'interior glazing': return <Layers className={iconClassName} />;
        case 'safety glass': return <ShieldCheck className={cn(iconClassName, "text-green-600")} />;
        case 'installation': return <Wind className={iconClassName} />;
        case 'renovation': return <Wind className={iconClassName} />;
        case 'automatic doors': return <DoorOpen className={iconClassName} />;
        default: return <div className={cn("bg-gray-200 rounded-full", iconClassName)} />;
    }
}
