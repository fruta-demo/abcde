import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DeviceMockup } from "@/components/landing/DeviceMockup";
import { Section } from "@/components/landing/Section";
import { demos } from "@/lib/landing/demos";

export function DemoGallery() {
  return (
    <Section>
      <div className="flex flex-col gap-8">
        <h2 className="text-display-large">이미 만들어진 데모를 직접 만져보세요</h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {demos.map((demo) => (
            <div key={demo.slug} className="card-standard flex flex-col gap-4">
              <DeviceMockup className="w-full">
                <div className="flex h-full items-center justify-center p-4">
                  <p className="text-caption">{demo.title}</p>
                </div>
              </DeviceMockup>

              <div className="flex flex-col gap-2">
                <Badge
                  variant="secondary"
                  className="w-fit rounded-[var(--radius-standard)] bg-grey100 text-grey700"
                >
                  {demo.industry}
                </Badge>
                <p className="text-subtitle">{demo.title}</p>
                <Link
                  href={`/${demo.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  열어보기 →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
