import { cn } from "@/lib/utils";

export const Css3 = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn(className)}
    >
      <path fill="#1572B6" d="M128 128H0V0h128z" />
      <path
        fill="#fff"
        d="m27.2 99l-5.6-63.2h84.8L101 99l-37 10.4z"
        opacity={0.05}
      />
      <path
        fill="#fff"
        d="M64 102.3L95.6 94l5.2-58.2H27.2l5.2 58.2L64 102.3z"
        opacity={0.05}
      />
      <path
        fill="#fff"
        d="M64 105.5L98.6 97l5.6-63.2H64v71.7z"
        opacity={0.05}
      />
      <path
        fill="#EBEBEB"
        d="M64 45.1v17.4h30.8l-1.9 21.3-15.8 4.3v-18.3h-1.9l.1 13 11-3 1.3-15.1H64V45.1zm0 0H35.4l.6 6.8h28v-.1h-.1zm0 8.7H36.3l.8 9h26.9v-.1h-.1z"
      />
      <path
        fill="#fff"
        d="M64 45.1v17.4h13.1l-.8 9H64v8.7h11.7l-1.3 15.1-11 3v-13h-1.9v18.3l15.8-4.3 1.9-21.3H64v-8.7h29.2l.6-6.8H64v-8.7h28l.4-4.8H29l.4 4.8h28l.4 4.8.1-.8H35.4l.6 6.8h28v-.1h-.1zm0 8.7H36.3l.8 9h26.9v-.1h-.1z"
      />
    </svg>
  );
};
