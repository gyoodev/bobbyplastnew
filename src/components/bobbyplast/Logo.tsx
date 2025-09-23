
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2 transition-colors duration-300", className)}>
    <svg width="128" height="35" viewBox="0 0 128 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
        <path d="M22.4 12.3V34.5H16.6V19.9L5.3 34.5H0.5L11.7 20V12.3H22.4Z" fill="currentColor"/>
        <path d="M42.5 12.3C48.1 12.3 52 16.1 52 21.9C52 27.7 48.1 31.5 42.5 31.5H33.1V12.3H42.5ZM38.8 26.9H42.5C45.3 26.9 46.8 24.9 46.8 21.9C46.8 18.9 45.3 16.9 42.5 16.9H38.8V26.9Z" fill="currentColor"/>
        <path d="M42.5 0C48.1 0 52 3.8 52 9.6C52 15.4 48.1 19.2 42.5 19.2H33.1V0H42.5ZM38.8 14.6H42.5C45.3 14.6 46.8 12.6 46.8 9.6C46.8 6.6 45.3 4.6 42.5 4.6H38.8V14.6Z" fill="currentColor"/>
        <path d="M72.6 12.3C78.2 12.3 82.1 16.1 82.1 21.9C82.1 27.7 78.2 31.5 72.6 31.5H63.2V12.3H72.6ZM68.9 26.9H72.6C75.4 26.9 76.9 24.9 76.9 21.9C76.9 18.9 75.4 16.9 72.6 16.9H68.9V26.9Z" fill="currentColor"/>
        <path d="M72.6 0C78.2 0 82.1 3.8 82.1 9.6C82.1 15.4 78.2 19.2 72.6 19.2H63.2V0H72.6ZM68.9 14.6H72.6C75.4 14.6 76.9 12.6 76.9 9.6C76.9 6.6 75.4 4.6 72.6 4.6H68.9V14.6Z" fill="currentColor"/>
        <path d="M99.5 12.3L104.8 25.1H94.1L99.5 12.3Z" fill="currentColor"/>
        <path d="M116.7 12.3V31.5H110.9V12.3H116.7Z" fill="currentColor"/>
        <path d="M107.5 12.3L102.2 25.1H112.8L107.5 12.3Z" fill="currentColor"/>
        <path d="M91.8 12.3V31.5H86V12.3H91.8Z" fill="currentColor"/>
    </svg>
  </div>
);

export default Logo;

    