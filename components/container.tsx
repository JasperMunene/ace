import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-10 lg:px-14 ${narrow ? "max-w-[740px]" : "max-w-6xl"} ${className}`}
    >
      {children}
    </div>
  );
}
