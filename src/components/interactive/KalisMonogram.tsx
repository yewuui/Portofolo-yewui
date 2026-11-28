interface KalisMonogramProps {
  size?: number;
  className?: string;
}

export function KalisMonogram({ size = 30, className = "" }: KalisMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        fill="#04293A"
        stroke="#064663"
        strokeWidth="1.5"
      />
      <path
        d="M7.5 7H12.2L16 14.3L19.8 7H24.5L18.2 18.2V25H13.8V18.2L7.5 7Z"
        fill="#F3EFE6"
      />
      <rect x="21" y="21" width="4.5" height="4.5" fill="#ECB365" />
    </svg>
  );
}
