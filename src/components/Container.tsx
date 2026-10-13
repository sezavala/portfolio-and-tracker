import React from "react";

// Shared page width. Extra classes (e.g. flex layout) can be passed in
// through the optional className prop; it defaults to an empty string.
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>
      {children}
    </div>
  );
}
