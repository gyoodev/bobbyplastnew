
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2 transition-colors duration-300", className)}>
    <svg width="128" height="35" viewBox="0 0 132 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-auto">
        <path d="M0.5 34.5V0.5H16.2C19.95 0.5 22.9167 1.41667 25.1 3.25C27.2833 5.08333 28.375 7.56667 28.375 10.7C28.375 13.5333 27.4917 15.8833 25.725 17.75C23.9583 19.6167 21.5417 20.7 18.475 21L29.175 34.5H22.475L12.925 20.9H5.75V34.5H0.5ZM5.75 16.3H16.825C18.6083 16.3 19.9833 15.7583 20.95 14.675C21.9167 13.5917 22.4 12.25 22.4 10.65C22.4 9.05 21.9083 7.75 20.925 6.75C19.9417 5.75 18.55 5.25 16.75 5.25H5.75V16.3Z" fill="currentColor"/>
        <path d="M33.05 34.5V0.5H48.75C52.5 0.5 55.4667 1.41667 57.65 3.25C59.8333 5.08333 60.925 7.56667 60.925 10.7C60.925 13.5333 60.0417 15.8833 58.275 17.75C56.5083 19.6167 54.0917 20.7 51.025 21L61.725 34.5H55.025L44.475 20.9H38.3V34.5H33.05ZM38.3 16.3H49.375C51.1583 16.3 52.5333 15.7583 53.5 14.675C54.4667 13.5917 54.95 12.25 54.95 10.65C54.95 9.05 54.4583 7.75 53.475 6.75C52.4917 5.75 51.1 5.25 49.3 5.25H38.3V16.3Z" fill="currentColor"/>
        <path d="M68.9 12.3V34.5H63.1V12.3H68.9Z" fill="currentColor"/>
        <path d="M96 12.3L101.3 25.1H90.6L96 12.3Z" fill="currentColor"/>
        <path d="M88.3 12.3V31.5H82.5V12.3H88.3Z" fill="currentColor"/>
        <path d="M104 12.3L98.7 25.1H109.3L104 12.3Z" fill="currentColor"/>
        <path d="M125.1 12.3V17.1H116.6V20.1H124.7V24.9H116.6V34.5H111.4V12.3H125.1Z" fill="currentColor"/>
    </svg>
  </div>
);

export default Logo;
