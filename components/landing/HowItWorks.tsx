import { Section } from "@/components/landing/Section";

const steps = [
  { number: "01", title: "테마 고르기" },
  { number: "02", title: '"어떤 가게인가요?" 한 줄 적기' },
  {
    number: "03",
    title: "5분 기다리기",
    description: "그 사이 우리는 미니 게임을 준비해뒀어요",
  },
];

export function HowItWorks() {
  return (
    <Section surface>
      <div className="flex flex-col gap-8">
        <h2 className="text-display-large">마법이 아닙니다. 3단계입니다.</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {steps.map((step) => (
            <div key={step.number} className="card-standard flex flex-col gap-3">
              <span className="text-subtitle text-blue600">{step.number}</span>
              <p className="text-heading">{step.title}</p>
              {step.description && <p className="text-body">{step.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
