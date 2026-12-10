import type * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Container({ className, children, ...props }: ContainerProps) {
  // Check if custom horizontal padding is provided
  const hasCustomPadding = className?.includes("px-");

  return (
    <div
      className={cn(
        "container mx-auto",
        !hasCustomPadding && "px-4 sm:px-6 lg:px-8",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
