import { Section } from "@/components/landing/Section";

const comparisons = [
  { label: "입력 항목 수", god: "1~2개", other: "20개 이상" },
  { label: "빈 항목 처리", god: "고드가 자동으로 채움", other: "그냥 빈 채로 출시됨" },
  { label: "디자인 책임", god: "디자인 일관성 보장", other: "사장님이 알아서 맞춰야 함" },
  { label: "결과 확인", god: "5분 후 실제 사이트", other: "일주일 협의 후 시안" },
];

export function WhyGod() {
  return (
    <Section surface>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="text-display-large">다른 빌더랑 뭐가 다른가요?</h2>
          <p className="text-body-large">더 좋다는 말 대신, 차이만 보여드릴게요.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="card-featured flex flex-col gap-4">
            <p className="text-subtitle text-blue600">GOD</p>
            <ul className="flex flex-col gap-4">
              {comparisons.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-col gap-1 border-b border-grey200 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-body-small text-grey500">{item.label}</span>
                  <span className="text-body text-grey900">{item.god}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-compact flex flex-col gap-4">
            <p className="text-subtitle text-grey700">보통의 사이트 빌더</p>
            <ul className="flex flex-col gap-4">
              {comparisons.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-col gap-1 border-b border-grey200 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-body-small text-grey500">{item.label}</span>
                  <span className="text-body text-grey700">{item.other}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
