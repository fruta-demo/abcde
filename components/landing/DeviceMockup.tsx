import { cn } from "@/lib/utils";

type DeviceMockupProps = {
  className?: string;
  children?: React.ReactNode;
};

export function DeviceMockup({ className, children }: DeviceMockupProps) {
  return (
    <div className={cn("device-mockup", className)}>
      <div className="device-screen">{children}</div>
    </div>
  );
}
