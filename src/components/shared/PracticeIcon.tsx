"use client";

import {
  Scale,
  Shield,
  Briefcase,
  Building2,
  Landmark,
  ScrollText,
} from "lucide-react";
import type { PracticeIconName } from "@/data/legalContent";

interface PracticeIconProps {
  name: PracticeIconName;
  className?: string;
  strokeWidth?: number;
}

export function PracticeIcon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.6,
}: PracticeIconProps) {
  switch (name) {
    case "scale":
      return <Scale className={className} strokeWidth={strokeWidth} />;
    case "shield":
      return <Shield className={className} strokeWidth={strokeWidth} />;
    case "briefcase":
      return <Briefcase className={className} strokeWidth={strokeWidth} />;
    case "building":
      return <Building2 className={className} strokeWidth={strokeWidth} />;
    case "landmark":
      return <Landmark className={className} strokeWidth={strokeWidth} />;
    case "scroll":
      return <ScrollText className={className} strokeWidth={strokeWidth} />;
  }
}
