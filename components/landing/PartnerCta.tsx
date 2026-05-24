import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/landing/Section";

export function PartnerCta() {
  return (
    <Section>
      <div className="card-compact flex flex-col gap-6 bg-grey100 p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2 md:max-w-md">
          <p className="text-subtitle text-grey700">디자이너이신가요? 대행사이신가요?</p>
          <p className="text-body text-grey600">
            당신의 테마를 GOD에 올리면, 고객이 알아서 데모를 만들어 상담을 신청합니다.
          </p>
        </div>

        <Button
          asChild
          variant="secondary"
          className="h-12 shrink-0 rounded-[var(--radius-large)] bg-white text-[15px] font-semibold text-grey700"
        >
          <Link href="/partners">파트너 신청하기 →</Link>
        </Button>
      </div>
    </Section>
  );
}
