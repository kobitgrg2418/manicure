type ArrowIconProps = {
  direction?: "left" | "right";
  className?: string;
};

export function ArrowIcon({
  direction = "right",
  className,
}: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className ? `arrow-icon ${className}` : "arrow-icon"}
      data-direction={direction}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M4.5 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
