/** The artist's own wordmark and ink ring, vector-traced from the supplied original image. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/vedikart-logo.svg"
      alt="Vedikart Studio"
      width={203}
      height={52}
      className={`h-auto max-w-full object-contain ${className}`}
    />
  );
}
