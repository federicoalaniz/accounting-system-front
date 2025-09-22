import * as React from "react";
import { cn } from "../../lib/utils";

export interface SidebarProps {
  children?: React.ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  return (
    <aside className={cn("w-64 bg-white border-r shadow-sm flex flex-col p-4", className)}>
      {children}
    </aside>
  );
}
