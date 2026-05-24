import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  surface?: boolean;
};

export function Section({ id, children, className, surface = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("px-5 py-12", surface && "section-surface", className)}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}
