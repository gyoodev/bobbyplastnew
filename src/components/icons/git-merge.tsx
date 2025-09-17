import { cn } from "@/lib/utils";

export const GitMerge = ({ className }: { className?: string }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      className={cn(className)}
    >
      <path fill="#1572B6" d="M128 128H0V0h128z" />
      <g opacity={0.5}>
        <path
          fill="#fff"
          d="M64 102.3L95.6 94l5.2-58.2H27.2l5.2 58.2z"
        />
        <path
          fill="#fff"
          d="M64 105.5L98.6 97l5.6-63.2H64z"
        />
      </g>
      <path
        fill="#F54D27"
        d="M103.1 89.2L64 103.7l-39-14.5 1.2-12.8 12.2 4.6v-30l-12.2 4.6-1.2-12.8 39-14.5 39.1 14.5-1.2 12.8-12.2-4.6v30l12.2-4.6z"
      />
      <path
        fill="#F54D27"
        d="M64 103.7v-45l-25.6-9.5v30z"
        opacity={0.2}
      />
      <circle cx={64} cy={27.4} r={8.2} fill="#F54D27" />
      <circle cx={103.1} cy={38.9} r={8.2} fill="#F54D27" />
      <circle cx={103.1} cy={89.2} r={8.2} fill="#F54D27" />
      <circle cx={24.9} cy={89.2} r={8.2} fill="#F54D2T" />
      <circle cx={24.9} cy={38.9} r={8.2} fill="#F54D27" />
      <circle cx={64} cy={27.4} r={5.2} fill="#fff" />
      <circle cx={103.1} cy={38.9} r={5.2} fill="#fff" />
      <circle cx={103.1} cy={89.2} r={5.2} fill="#fff" />
      <circle cx={24.9} cy={89.2} r={5.2} fill="#fff" />
      <circle cx={24.9} cy={38.9} r={5.2} fill="#fff" />
    </svg>
  );
};
