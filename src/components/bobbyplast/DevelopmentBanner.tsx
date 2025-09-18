
import { AlertTriangle } from 'lucide-react';

const DevelopmentBanner = () => {
    return (
        <div className="bg-yellow-500 text-black p-2 text-center text-sm font-semibold flex items-center justify-center gap-2 w-full">
            <AlertTriangle className="h-4 w-4" />
            <span>This site is currently under development.</span>
        </div>
    )
}

export default DevelopmentBanner;
