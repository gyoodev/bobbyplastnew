import { cn } from "@/lib/utils";

export const Html5 = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn(className)}
    >
      <path fill="#E34F26" d="M27.2 108.3L16.1 0h95.8l-11.1 108.3L64 128z" />
      <path fill="#F16529" d="M64 116.3l37-10.1 9.6-95.2H64z" />
      <path
        fill="#EBEBEB"
        d="M64 22.2v17.4h30.8l-1.9 21.3-15.8 4.3v-18.3h-1.9l.1 13 11-3 1.3-15.1H64V22.2zm0 43.1v18.3l15.8-4.3 1.9-21.3H64v17.4h-1.9l.1-13 11-3 1.3-15.1H64v-8.7h29.2l.6-6.8H64v-8.7h28l.4-4.8H29l.4 4.8h28l.4 4.8.1-.8H35.4l.6 6.8h28v-.1h-.1zm0 8.7H36.3l.8 9h26.9v-.1h-.1z"
      />
      <path
        fill="#fff"
        d="M64 65.3v17.4H39.4l-1.9-21.3h26.5zm-24.6 21.3h11.7l-1.3 15.1 11 3v13h-1.9v-18.3l-15.8-4.3z"
      />
    </svg>
  );
};
