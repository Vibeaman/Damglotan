import logo from "@/assets/damglotan-logo.png";
import { cn } from "@/lib/utils";
export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <img src={logo} alt="Damglotan Properties" width={900} height={532}
      className={cn("h-10 w-auto", light && "brightness-0 invert", className)} />
  );
}
