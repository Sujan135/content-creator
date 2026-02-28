"use client";

import { HeroUIProvider } from "@heroui/react";

export default function HeroUIContext({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HeroUIProvider>{children}</HeroUIProvider>;
}
