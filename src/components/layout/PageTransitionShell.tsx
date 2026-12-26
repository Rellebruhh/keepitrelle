"use client";

import { usePathname } from "next/navigation";
import { DarksignBackdrop } from "@/components/souls/DarksignBackdrop";

export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex-1 outline-none"
    >
      {pathname !== "/" && <DarksignBackdrop interior />}
      <div key={pathname} className="route-reveal">
        {children}
      </div>
    </main>
  );
}
