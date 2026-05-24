import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DeviceMockup } from "@/components/landing/DeviceMockup";
import { Section } from "@/components/landing/Section";

export function HeroSection() {
  return (
    <Section>
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex w-full flex-col items-center gap-6 text-center lg:max-w-xl lg:items-start lg:text-left">
          <div className="flex flex-col gap-3">
            <h1 className="text-display-hero">5분이면 내 가게 모바일 사이트.</h1>
            <p className="text-body-large">비워둔 곳은 고드가 채워드려요.</p>
          </div>

          <div className="flex w-full flex-col items-center gap-4 lg:items-start">
            <Button
              asChild
              className="h-14 w-full max-w-sm rounded-[var(--radius-large)] text-[17px] font-semibold lg:w-auto"
            >
              <a href="https://app.godweb.com">내 사이트 데모 만들기</a>
            </Button>
            <Link href="/partners" className="text-link">
              디자이너·대행사이신가요? 파트너로 함께하기 →
            </Link>
          </div>

          <p className="text-caption">
            이미 127명의 사장님이 GOD으로 데모를 만들었어요.
          </p>
        </div>

        <div className="flex w-full justify-center lg:w-auto">
          <DeviceMockup>
            {/* TODO: 실제 데모 임베드 */}
            <div className="flex h-full flex-col items-center justify-center gap-2 p-4">
              <div className="h-3 w-16 rounded-full bg-grey200" />
              <div className="h-24 w-full rounded-[var(--radius-compact)] bg-grey200" />
              <div className="h-8 w-full rounded-[var(--radius-compact)] bg-grey200" />
              <div className="h-8 w-3/4 rounded-[var(--radius-compact)] bg-grey200" />
              <p className="mt-2 text-caption">데모 미리보기</p>
            </div>
          </DeviceMockup>
        </div>
      </div>
    </Section>
  );
}
