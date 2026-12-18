import {
  Building2,
  ClipboardCheck,
  Compass,
  HardHat,
  Layers,
  ShieldCheck,
} from "lucide-react";

interface ServiceIconProps {
  name: string;
  className?: string;
}

export function ServiceIcon({ name, className = "w-6 h-6" }: ServiceIconProps) {
  switch (name) {
    case "ClipboardCheck":
      return <ClipboardCheck className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Building2":
      return <Building2 className={className} />;
    case "HardHat":
      return <HardHat className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
    default:
      return <Layers className={className} />;
  }
}
