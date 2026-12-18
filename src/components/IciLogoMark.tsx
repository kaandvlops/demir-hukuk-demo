"use client";

import Image from "next/image";

interface IciLogoMarkProps {
  size?: "sm" | "md";
  isDark?: boolean;
}

export function IciLogoMark({ size = "sm", isDark = false }: IciLogoMarkProps) {
  const dim = size === "md" ? "h-12 w-12" : "h-10 w-10";
  return (
    <div
      className={`relative shrink-0 overflow-hidden border ${dim} ${
        isDark ? "border-zinc-700 bg-zinc-900" : "border-zinc-300 bg-zinc-950"
      }`}
    >
      <Image
        src="/images/ici-logo.jpg"
        alt="I.C.I — International Investment Consultant Lawyer"
        fill
        sizes="48px"
        className="object-cover"
      />
    </div>
  );
}
