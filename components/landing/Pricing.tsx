import { Button } from "@/components/ui/button";
import { Section } from "@/components/landing/Section";

const plans = [
  {
    name: "무료 데모",
    price: "0원",
    features: [
      "2페이지 한정, godweb.com/슬러그 형태",
      "데모 영구 보존",
      "발행 안 됨(검색엔진 노출 X)",
    ],
    featured: false,
  },
  {
    name: "정식 발행",
    price: "월 9,900원",
    features: ["페이지 추가 가능", "SEO 활성화", "문의 폼", "방문자 통계"],
    featured: true,
  },
  {
    name: "커스텀 도메인",
    price: "월 19,900원",
    features: ["자체 도메인 연결", "위 모든 기능 포함"],
    featured: false,
  },
];

export function Pricing() {
  return (
    <Section>
      <div className="flex flex-col gap-8">
        <h2 className="text-display-large">요금</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.featured
                  ? "card-featured flex flex-col gap-4"
                  : "card-standard flex flex-col gap-4"
              }
            >
              <div className="flex flex-col gap-2">
                <p className="text-subtitle">{plan.name}</p>
                <p className="text-display-large tabular-nums">{plan.price}</p>
                <p className="text-caption">(베타 기간 무료, 가격은 변경될 수 있어요)</p>
              </div>

              <ul className="flex flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="text-body">
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={plan.featured ? "default" : "secondary"}
                className="mt-auto h-12 rounded-[var(--radius-large)] text-[15px] font-semibold"
              >
                <a href="https://app.godweb.com">시작하기</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
